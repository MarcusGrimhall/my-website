import { describe, it, expect } from "vitest";
import { tokenize, search, findAnswer, suggestedEntries } from "./retrieval";

describe("tokenize", () => {
    it("drops stopwords and punctuation", () => {
        expect(tokenize("What are your skills?")).toEqual(["skill"]);
    });

    it("folds diacritics so accented and plain spellings match", () => {
        expect(tokenize("på fritiden")).toEqual(tokenize("pa fritiden"));
    });

    it("returns nothing for a query that is only stopwords", () => {
        expect(tokenize("what is the")).toEqual([]);
    });
});

describe("search", () => {
    it("ranks the education entry first for a study question", () => {
        const [top] = search("where did you study");
        expect(top.entry.id).toBe("education");
    });

    it("ranks the projects entry first for a project question", () => {
        const [top] = search("what projects have you built");
        expect(top.entry.id).toBe("projects");
    });

    it("resolves synonyms to the right entry", () => {
        // "uni" appears in no document; only the synonym map connects it.
        const [top] = search("which uni did you go to");
        expect(top.entry.id).toBe("education");
    });

    it("matches Swedish through the synonym map", () => {
        const [top] = search("var har du jobbat");
        expect(top.entry.id).toBe("experience");
    });
});

describe("findAnswer", () => {
    it("answers a question the knowledge base covers", () => {
        const result = findAnswer("how can i contact you");
        expect(result).not.toBeNull();
        expect(result?.entry.id).toBe("contact");
    });

    it("returns null for a topic it has nothing on", () => {
        expect(findAnswer("what is your favourite pizza topping")).toBeNull();
    });

    it("returns null for an empty or stopword-only question", () => {
        expect(findAnswer("")).toBeNull();
        expect(findAnswer("what is the")).toBeNull();
    });

    it("answers when filler words surround one strong keyword", () => {
        const result = findAnswer("tell me about your projects");
        expect(result?.entry.id).toBe("projects");
    });

    it("refuses when the informative terms are absent from the corpus", () => {
        // "projects" matches, but the question is really about pricing -
        // the unmatched specific terms outweigh the one incidental hit.
        expect(findAnswer("what hourly rate do you charge for pizza")).toBeNull();
    });

    it("surfaces links so answers can point at real pages", () => {
        const result = findAnswer("how can i contact you");
        expect(result?.entry.links?.[0].to).toBe("/contact");
    });
});

describe("suggestedEntries", () => {
    it("returns the entries flagged for the starter chips", () => {
        const suggestions = suggestedEntries();
        expect(suggestions.length).toBeGreaterThan(0);
        expect(suggestions.every((entry) => entry.suggested)).toBe(true);
    });
});
