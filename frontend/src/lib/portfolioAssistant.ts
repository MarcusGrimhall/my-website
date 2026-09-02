import { KNOWLEDGE, type KnowledgeEntry, type KnowledgeLink } from "../data/knowledge";
import { search, tokenize } from "./retrieval";

export interface AssistantContext {
    topicIds: string[];
}

export interface AssistantReply {
    text: string;
    links?: KnowledgeLink[];
    context: AssistantContext;
}

const EMPTY_CONTEXT: AssistantContext = { topicIds: [] };
const verified = (entry: KnowledgeEntry) =>
    !entry.answer.toLowerCase().includes("placeholder");

const swedishSignals = new Set([
    "hej", "vem", "vad", "vilka", "beratta", "mer", "kontakt", "hemsida",
    "byggd", "marcus", "tack", "och", "honom", "han",
]);

const isSwedish = (text: string) =>
    /[åäö]/i.test(text) ||
    /\b(vem|vad|var|hur|vilka|har|är|och|om|jag|han|honom|kontaktar|jobbat)\b/i.test(text) ||
    tokenize(text).some((token) => swedishSignals.has(token));

const answerFor = (entry: KnowledgeEntry, swedish: boolean) =>
    swedish && entry.answerSv ? entry.answerSv : entry.answer;

const uniqueLinks = (entries: KnowledgeEntry[]): KnowledgeLink[] => {
    const links = entries.flatMap((entry) => entry.links ?? []);
    return links.filter((link, index) => links.findIndex((item) => item.to === link.to) === index);
};

const contextualFollowUp = (query: string) =>
    /^(och\b|även\b|berätta mer|mer\??$|hur då|varför|what about\b|tell me more|more\??$|why\??$)/i
        .test(query.trim());

export const getPortfolioReply = (
    query: string,
    context: AssistantContext = EMPTY_CONTEXT
): AssistantReply => {
    const trimmed = query.trim();
    const swedish = isSwedish(trimmed);

    if (/^(hej|hejsan|tjena|hallå|hello|hi|hey)[!.? ]*$/i.test(trimmed)) {
        return {
            text: swedish ? "Hej! Vad vill du veta om Marcus?" : "Hi! What would you like to know about Marcus?",
            context,
        };
    }

    if (/^(tack|tack så mycket|thanks|thank you)[!.? ]*$/i.test(trimmed)) {
        return {
            text: swedish
                ? "Varsågod! Fråga gärna om det är något mer du undrar över."
                : "You're welcome! Feel free to ask another question.",
            context,
        };
    }

    if (/^(vem är marcus|vem ar marcus|who is marcus)[?.! ]*$/i.test(trimmed)) {
        const identity = KNOWLEDGE.find((entry) => entry.id === "who")!;
        return {
            text: answerFor(identity, swedish),
            links: identity.links,
            context: { topicIds: [identity.id] },
        };
    }

    const previousEntries = context.topicIds
        .map((id) => KNOWLEDGE.find((entry) => entry.id === id))
        .filter((entry): entry is KnowledgeEntry => Boolean(entry && verified(entry)));

    if (contextualFollowUp(trimmed) && previousEntries.length > 0) {
        const entries = previousEntries.slice(0, 2);
        return {
            text: entries.map((entry) => answerFor(entry, swedish)).join("\n\n"),
            links: uniqueLinks(entries),
            context: { topicIds: entries.map((entry) => entry.id) },
        };
    }

    const ranked = search(trimmed, 4);
    const bestScore = ranked[0]?.score ?? 0;
    const bestCoverage = ranked[0]?.coverage ?? 0;
    const entries = ranked
        .filter((result) => result.coverage >= 0.4)
        .filter((result) => result.coverage >= bestCoverage * 0.8)
        .filter((result) => result.score >= bestScore * 0.45)
        .map((result) => result.entry)
        .filter(verified)
        .slice(0, 2);

    if (entries.length === 0) {
        return {
            text: swedish
                ? "Jag har inte tillräckligt med information om det ännu. Fråga gärna om Marcus, hemsidan eller hur du kommer i kontakt med honom."
                : "I don't have enough information about that yet. Try asking about Marcus, this website, or how to contact him.",
            context,
        };
    }

    const intro = entries.length > 1
        ? (swedish ? "Jag hittade information om flera delar:" : "I found information about a few related topics:")
        : "";
    const body = entries
        .map((entry) => entries.length > 1
            ? `${entry.title}: ${answerFor(entry, swedish)}`
            : answerFor(entry, swedish))
        .join("\n\n");

    return {
        text: intro ? `${intro}\n\n${body}` : body,
        links: uniqueLinks(entries),
        context: { topicIds: entries.map((entry) => entry.id) },
    };
};
