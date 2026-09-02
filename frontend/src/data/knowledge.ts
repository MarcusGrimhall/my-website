/* ============================================
   Kunskapsbasen som chatten svarar ur.

   Varje post ar ett fristaende svar. Retrievalen
   matchar besokarens fraga mot title + questions +
   keywords + answer, och visar sedan `answer` ordagrant.
   Modellen skriver alltsa inget - du gor det.

   Att lagga till ett amne: lagg till en post har.
   Inget index behover byggas om, det sker vid uppstart.

   TODO: alla svar nedan ar platshallare. Byt ut dem.
   ============================================ */

export interface KnowledgeLink {
    label: string;
    /** Intern route, t.ex. "/projects". */
    to: string;
}

export interface KnowledgeEntry {
    id: string;
    /** Kort rubrik. Indexeras och visas som forslag. */
    title: string;
    /** Exempel pa hur fragan kan stallas. Indexeras, visas aldrig. */
    questions: string[];
    /** Extra soktermer, inkl. synonymer och engelska/svenska varianter. */
    keywords: string[];
    /** Svaret som visas ordagrant. */
    answer: string;
    /** Valfri svensk version av svaret. */
    answerSv?: string;
    links?: KnowledgeLink[];
    /** Visas som klickbart forslag i chatten. */
    suggested?: boolean;
}

export const KNOWLEDGE: KnowledgeEntry[] = [
    {
        id: "who",
        title: "Who are you?",
        questions: [
            "who are you",
            "tell me about yourself",
            "vem ar du",
            "beratta om dig sjalv",
        ],
        keywords: ["about", "intro", "introduction", "bio", "background", "om"],
        answer:
            "Marcus Grimhall is a developer based in Sweden. The assistant can tell visitors more as verified information is added to the website.",
        answerSv:
            "Marcus Grimhall är en svensk utvecklare. Assistenten kan berätta mer om honom i takt med att verifierad information läggs till på hemsidan.",
        links: [{ label: "More about me", to: "/about" }],
        suggested: true,
    },
    {
        id: "skills",
        title: "Technical skills",
        questions: [
            "what are your skills",
            "what technologies do you use",
            "what languages do you know",
            "vilka tekniker kan du",
        ],
        keywords: [
            "skill",
            "skills",
            "tech",
            "technology",
            "stack",
            "language",
            "programming",
            "framework",
            "tools",
            "teknik",
            "sprak",
        ],
        answer:
            "Placeholder. List the languages, frameworks and tools you actually work with here, and say which ones you reach for first.",
        links: [{ label: "Skills on my about page", to: "/about" }],
        suggested: true,
    },
    {
        id: "experience",
        title: "Work experience",
        questions: [
            "where have you worked",
            "what is your experience",
            "tell me about your work history",
            "var har du jobbat",
        ],
        keywords: [
            "experience",
            "work",
            "job",
            "employment",
            "career",
            "role",
            "position",
            "company",
            "erfarenhet",
            "jobb",
            "arbete",
        ],
        answer:
            "Placeholder. Summarise your roles here - where, when, and what you actually did.",
        links: [{ label: "Full experience", to: "/about" }],
        suggested: true,
    },
    {
        id: "education",
        title: "Education",
        questions: [
            "what did you study",
            "where did you study",
            "what is your education",
            "vad har du pluggat",
        ],
        keywords: [
            "education",
            "study",
            "studied",
            "degree",
            "university",
            "school",
            "college",
            "bachelor",
            "master",
            "utbildning",
            "studier",
            "universitet",
            "examen",
        ],
        answer:
            "Placeholder. Add your degree, institution and years here.",
        links: [{ label: "Education", to: "/about" }],
    },
    {
        id: "projects",
        title: "Projects",
        questions: [
            "what projects have you built",
            "show me your work",
            "what have you made",
            "vilka projekt har du gjort",
        ],
        keywords: [
            "project",
            "projects",
            "portfolio",
            "built",
            "build",
            "made",
            "side",
            "projekt",
        ],
        answer:
            "Placeholder. Describe the kind of projects you build. Individual projects live on the projects page.",
        links: [{ label: "See all projects", to: "/projects" }],
        suggested: true,
    },
    {
        id: "contact",
        title: "How to get in touch",
        questions: [
            "how can i contact you",
            "what is your email",
            "how do i reach you",
            "hur kontaktar jag dig",
        ],
        keywords: [
            "contact",
            "email",
            "mail",
            "phone",
            "reach",
            "touch",
            "linkedin",
            "github",
            "hire",
            "kontakt",
            "telefon",
        ],
        answer:
            "The quickest way is the contact form, or the icons in the bottom right of any page - phone, email, LinkedIn and GitHub are all there.",
        answerSv:
            "Det snabbaste sättet är kontaktformuläret eller ikonerna längst ned till höger på sidan. Där finns telefon, e-post, LinkedIn och GitHub.",
        links: [{ label: "Contact form", to: "/contact" }],
        suggested: true,
    },
    {
        id: "location",
        title: "Where I'm based",
        questions: [
            "where are you based",
            "where do you live",
            "what country are you in",
            "var bor du",
        ],
        keywords: [
            "location",
            "based",
            "live",
            "city",
            "country",
            "sweden",
            "swedish",
            "remote",
            "plats",
            "sverige",
            "bor",
        ],
        answer:
            "I'm based in Sweden. Placeholder - add your city and whether you work remotely.",
    },
    {
        id: "availability",
        title: "Availability for work",
        questions: [
            "are you looking for work",
            "are you available",
            "can i hire you",
            "soker du jobb",
        ],
        keywords: [
            "available",
            "availability",
            "hiring",
            "hire",
            "open",
            "opportunity",
            "freelance",
            "consulting",
            "looking",
            "tillganglig",
            "anstalla",
        ],
        answer:
            "Placeholder. Say whether you're open to roles, freelance work, or not looking right now.",
        links: [{ label: "Get in touch", to: "/contact" }],
    },
    {
        id: "interests",
        title: "Interests outside work",
        questions: [
            "what do you do for fun",
            "what are your hobbies",
            "what are you interested in",
            "vad gor du pa fritiden",
        ],
        keywords: [
            "hobby",
            "hobbies",
            "interest",
            "interests",
            "fun",
            "free",
            "spare",
            "outside",
            "fritid",
            "intressen",
        ],
        answer:
            "Placeholder. What you get up to when you're not working.",
    },
    {
        id: "this-site",
        title: "How this site was built",
        questions: [
            "how was this site built",
            "what is this website made with",
            "what stack does this site use",
            "hur ar sajten byggd",
        ],
        keywords: [
            "site",
            "website",
            "built",
            "stack",
            "react",
            "vite",
            "typescript",
            "tailwind",
            "source",
            "code",
            "sajt",
            "hemsida",
        ],
        answer:
            "Vite, React and TypeScript, styled with Tailwind and a set of CSS design tokens. This chat is a keyword search over a small hand-written knowledge base - it runs entirely in your browser, with no server and no AI model behind it.",
        answerSv:
            "Hemsidan är byggd med Vite, React och TypeScript och stylad med Tailwind och CSS-variabler. Assistenten söker i en handskriven kunskapsbas och körs helt i webbläsaren utan server eller extern AI-modell.",
    },
];
