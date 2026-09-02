import { describe, expect, it } from "vitest";
import { getPortfolioReply } from "./portfolioAssistant";

describe("portfolio assistant", () => {
    it("answers greetings conversationally", () => {
        expect(getPortfolioReply("Hej").text).toContain("Hej");
    });

    it("returns verified information and remembers its topic", () => {
        const reply = getPortfolioReply("Vem är Marcus?");
        expect(reply.text).toContain("svensk utvecklare");
        expect(reply.context.topicIds).toContain("who");
    });

    it("uses the previous topic for a follow-up", () => {
        const first = getPortfolioReply("Hur kontaktar jag Marcus?");
        const followUp = getPortfolioReply("Berätta mer", first.context);
        expect(followUp.context.topicIds).toContain("contact");
        expect(followUp.text).toContain("kontaktformuläret");
    });

    it("does not expose placeholder content", () => {
        const reply = getPortfolioReply("Var har Marcus jobbat?");
        expect(reply.text.toLowerCase()).not.toContain("placeholder");
        expect(reply.text).toContain("inte tillräckligt");
    });
});
