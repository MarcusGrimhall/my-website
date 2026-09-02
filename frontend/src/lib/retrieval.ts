/* ============================================
   BM25 retrieval over the local knowledge base.

   Runs entirely in the browser - no API, no key, no cost.
   The index is built once at module load; the knowledge
   base is small enough that this is sub-millisecond.
   ============================================ */

import { KNOWLEDGE, type KnowledgeEntry } from "../data/knowledge";

/* Words carrying no retrieval signal, English and Swedish. */
const STOPWORDS = new Set([
    // English
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "did",
    "do", "does", "for", "from", "had", "has", "have", "he", "her", "his", "how",
    "i", "in", "is", "it", "its", "me", "my", "of", "on", "or", "she", "so",
    "some", "tell", "that", "the", "their", "them", "then", "there", "these",
    "they", "this", "to", "us", "was", "we", "were", "what", "when", "where",
    "which", "who", "why", "will", "with", "would", "you", "your", "marcus",
    // Swedish
    "att", "av", "de", "den", "det", "du", "en", "ett", "for", "har", "hur",
    "jag", "kan", "med", "mig", "min", "mina", "och", "om", "pa", "som", "till",
    "vad", "var", "vilka", "vilken", "ar",
]);

/* Author-controlled synonyms. More reliable than a stemmer:
   each key expands to the listed terms at query time. */
const SYNONYMS: Record<string, string[]> = {
    uni: ["university"],
    school: ["university", "education"],
    studies: ["education", "study"],
    cv: ["experience", "resume"],
    resume: ["experience", "cv"],
    resumé: ["experience", "cv"],
    job: ["work", "experience"],
    jobs: ["work", "experience"],
    career: ["work", "experience"],
    employer: ["work", "company"],
    tech: ["technology", "skill"],
    stack: ["technology", "skill"],
    coding: ["programming", "skill"],
    code: ["programming", "skill"],
    languages: ["language", "programming"],
    email: ["contact", "mail"],
    mail: ["contact", "email"],
    phone: ["contact"],
    linkedin: ["contact"],
    github: ["contact", "projects"],
    hire: ["available", "work"],
    hiring: ["available", "work"],
    freelance: ["available", "work"],
    portfolio: ["projects"],
    built: ["projects", "build"],
    hobby: ["interests"],
    hobbies: ["interests"],
    // Swedish -> English, so either language hits the same entries
    jobb: ["work", "experience"],
    arbete: ["work", "experience"],
    utbildning: ["education"],
    studier: ["education", "study"],
    universitet: ["university", "education"],
    examen: ["degree", "education"],
    kontakt: ["contact"],
    telefon: ["contact", "phone"],
    projekt: ["projects"],
    teknik: ["technology", "skill"],
    sprak: ["language", "programming"],
    fritid: ["interests"],
    intressen: ["interests"],
    bor: ["live", "location"],
    sverige: ["sweden", "location"],
    hemsida: ["website", "site"],
    sajt: ["website", "site"],
};

/** Strip accents so "på" and "pa" tokenise identically. */
const foldDiacritics = (text: string): string =>
    text.normalize("NFD").replace(/\p{M}/gu, "");

/** Drop a plural "s" - the only stemming safe enough to apply blindly. */
const stem = (word: string): string => {
    if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
    if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) {
        return word.slice(0, -1);
    }
    return word;
};

export const tokenize = (text: string): string[] =>
    foldDiacritics(text.toLowerCase())
        .split(/[^\p{L}\p{N}]+/u)
        .filter((token) => token.length > 1 && !STOPWORDS.has(token))
        .map(stem);

/** Query tokens plus their synonym expansions, grouped by source token. */
const expandQuery = (tokens: string[]): string[][] =>
    tokens.map((token) => {
        const expansions = SYNONYMS[token] ?? [];
        return [token, ...expansions.flatMap((word) => tokenize(word))];
    });

interface IndexedDocument {
    entry: KnowledgeEntry;
    /** Term -> frequency within this document. */
    frequencies: Map<string, number>;
    length: number;
}

const buildDocument = (entry: KnowledgeEntry): IndexedDocument => {
    const tokens = tokenize(
        [
            entry.title,
            ...entry.questions,
            ...entry.keywords,
            entry.answer,
            entry.answerSv ?? "",
        ].join(" ")
    );

    const frequencies = new Map<string, number>();
    for (const token of tokens) {
        frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
    }

    return { entry, frequencies, length: tokens.length };
};

const documents: IndexedDocument[] = KNOWLEDGE.map(buildDocument);

const documentFrequency = new Map<string, number>();
for (const doc of documents) {
    for (const term of doc.frequencies.keys()) {
        documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
}

const averageLength =
    documents.reduce((sum, doc) => sum + doc.length, 0) / (documents.length || 1);

/* Standard BM25 parameters. */
const K1 = 1.5;
const B = 0.75;

const inverseDocumentFrequency = (term: string): number => {
    const df = documentFrequency.get(term) ?? 0;
    if (df === 0) return 0;
    return Math.log(1 + (documents.length - df + 0.5) / (df + 0.5));
};

/* Weight of a term appearing in exactly one document - the most a term
   in this corpus can be worth. Terms absent from the corpus are treated
   as at least this informative: failing to match them is meaningful. */
const MAX_IDF = Math.log(1 + (documents.length - 1 + 0.5) / 1.5);

/** How informative a query term is, taking its best synonym into account. */
const groupWeight = (group: string[]): number => {
    let best = 0;
    let known = false;

    for (const term of group) {
        if (documentFrequency.has(term)) {
            known = true;
            best = Math.max(best, inverseDocumentFrequency(term));
        }
    }

    return known ? best : MAX_IDF;
};

export interface SearchResult {
    entry: KnowledgeEntry;
    score: number;
    /** How many distinct query terms this document matched. */
    matchedTerms: number;
    /**
     * Share of the question's total information weight that this document
     * matched, 0-1. A rare, specific term carries far more weight than a
     * common one, so this is a better confidence signal than a term count.
     */
    coverage: number;
}

export const search = (query: string, limit = 3): SearchResult[] => {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) return [];

    const termGroups = expandQuery(queryTokens);
    const weights = termGroups.map(groupWeight);
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

    const results = documents.map((doc) => {
        let score = 0;
        let matchedTerms = 0;
        let matchedWeight = 0;

        termGroups.forEach((group, index) => {
            // A query term counts once, however many synonyms hit.
            let bestForGroup = 0;

            for (const term of group) {
                const frequency = doc.frequencies.get(term);
                if (!frequency) continue;

                const idf = inverseDocumentFrequency(term);
                const denominator =
                    frequency + K1 * (1 - B + (B * doc.length) / averageLength);
                bestForGroup = Math.max(
                    bestForGroup,
                    idf * ((frequency * (K1 + 1)) / denominator)
                );
            }

            if (bestForGroup > 0) {
                score += bestForGroup;
                matchedTerms += 1;
                matchedWeight += weights[index];
            }
        });

        return {
            entry: doc.entry,
            score,
            matchedTerms,
            coverage: totalWeight > 0 ? matchedWeight / totalWeight : 0,
        };
    });

    return results
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
};

/**
 * The share of a question's information weight that must be matched before
 * an answer is offered. Below this the honest response is "I don't know".
 */
export const MIN_COVERAGE = 0.45;

/**
 * Best answer for a question, or null when the knowledge base does not
 * cover it. The refusal is mechanical rather than a plea to a model:
 * unmatched terms count against the question in proportion to how
 * informative they are, so a question about something absent from the
 * corpus cannot squeak through on one incidental word.
 */
export const findAnswer = (query: string): SearchResult | null => {
    const [best] = search(query, 1);
    if (!best || best.coverage < MIN_COVERAGE) return null;
    return best;
};

/** Entries flagged as suggested, for the starter chips in the chat. */
export const suggestedEntries = (): KnowledgeEntry[] =>
    KNOWLEDGE.filter(
        (entry) => entry.suggested && !entry.answer.toLowerCase().includes("placeholder")
    );
