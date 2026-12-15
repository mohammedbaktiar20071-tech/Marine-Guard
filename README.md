# Marine Guard — Ocean Learning Lab

A responsive, offline-friendly educational prototype for a student competition. It introduces marine habitats, explains protected-area concepts using a fictional diagram, and includes a short interactive conservation quiz.

## Important scope

This repository is an **educational demo only**. It does not request or use GPS, display real marine boundaries, identify routes or moorings, simulate vessel travel, issue navigation alerts, or provide official legal or emergency advice. The protected-area diagram is conceptual and has no coordinates. The learning text is general background, not a statement of local law. Use current information from the relevant official authority for any real-world activity.

## Features

- Responsive layout for desktop and mobile
- Habitat learning cards
- Fictional protected-area concept diagram
- Three-question interactive quiz with scoring and feedback
- Installable Progressive Web App shell
- Basic offline caching through a service worker
- Automated tests using Node's built-in test runner

## Run locally

Requires Node.js 18 or newer. No third-party packages are required.

```bash
npm test
npm start
```

Then open http://localhost:8080.

## Publish with GitHub Pages

1. Create or open your GitHub repository.
2. Upload the contents of this folder to the repository's `main` branch.
3. Open **Settings → Pages** and set the source to **GitHub Actions**.
4. The included workflow runs `npm test` and publishes the `public/` directory.

The site will be available at the GitHub Pages URL shown in repository settings after the workflow completes.

## Project structure

```text
.github/workflows/pages.yml   GitHub Pages deployment workflow
public/
  index.html                  App page
  css/styles.css              Responsive styling
  js/main.js                  Quiz and page interactions
  sw.js                       Offline asset cache
  manifest.webmanifest        PWA metadata
  icons/                      App icons
scripts/serve.js              Local development server
test/quiz.test.js              Automated quiz-content checks
```

## Competition presentation notes

Suggested description: “Marine Guard is an educational prototype that helps learners understand marine habitats and conservation principles. It demonstrates responsive web design, offline-first delivery, and interactive learning.”

Do not describe this version as a live marine monitoring, navigation, or safety system.
