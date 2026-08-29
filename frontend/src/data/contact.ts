/* ============================================
   Fyll i dina uppgifter har - de anvands av
   ContactDock (ikonerna nere till hoger),
   kontaktformularet och CV-sidan.
   ============================================ */

export const CONTACT = {
    // Internationellt format sa att tel:-lanken fungerar aven fran utlandet.
    phone: "+46 76 611 93 00",
    email: "marcus.grimhall@gmail.com",
    linkedin: "https://www.linkedin.com/in/marcus-grimhall-a7263a170/",
    github: "https://github.com/MarcusGrimhall",
};

/* Formularet ligger pa https://formspree.io/f/mvkogpqr */
export const FORMSPREE_ID = "mvkogpqr";

export const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

/** True nar uppgifterna faktiskt ar ifyllda. */
export const isConfigured = (value: string) => !value.startsWith("TODO_");
