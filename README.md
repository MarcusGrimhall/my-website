# My website

Personal website by Marcus Grimhall.

## Stack

Vite 5 · React 18 · TypeScript · Tailwind 3 · shadcn/ui · framer-motion · React Router 6

## Getting started

The app lives in `frontend/`.

```bash
cd frontend
npm install
npm run dev      # http://localhost:8080
npm run build    # production build into frontend/dist
npm run lint
npm run test
```

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and publishes the
site on every push to `main`. In the GitHub repository, open **Settings → Pages**
and select **GitHub Actions** as the deployment source. The project site will be
available at `https://marcusgrimhall.github.io/my-website/`.

## Structure

```
frontend/
├── index.html
└── src/
    ├── variables.css       Design tokens (colours, fonts, radius) - single source of truth
    ├── data/
    │   ├── contact.ts      Phone, email, LinkedIn, GitHub, Formspree ID
    │   └── projects.json   Project list
    ├── pages/              Index, About, Projects, Contact, CV, NotFound
    └── components/
        ├── ContactDock.tsx   Fixed contact icons, bottom right of every page
        ├── ChatInterface.tsx AI chat mock-up, embedded at the foot of /about
        └── ui/               shadcn components
```

Four tabs: Home, Projects, About, Contact. The home page is a short intro only;
everything about me lives on `/about`, with the chatbot below it.

## Configuration

Contact details and the Formspree form ID are all in `frontend/src/data/contact.ts`.

The portfolio assistant uses the verified entries in
`frontend/src/data/knowledge.ts`. It runs entirely in the visitor's browser,
requires no API key and has no per-message cost.

## Still to do

- Replace `/placeholder.svg` in the About section with a cut-out photo (transparent PNG)
- Write the About copy and fill in the three quick facts
- Add projects to `frontend/src/data/projects.json`
- Add CV pages to `frontend/public/` and reference them in `CVPage.tsx`

## Credits

The initial layout was adapted from a portfolio template. All content, styling and
configuration are my own.
