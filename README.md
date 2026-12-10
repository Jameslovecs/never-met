# Never Met · A journal of small encounters

> I’ve never met you. But I remember.

An open-source, English-language interactive fiction experience told from an AI's first-person perspective. Inspired by the outsider narration of *I Am a Cat*, with original stories about companionship, expression, and memory.

**Live site:** https://never-met-stories.jamesbonds520.chatgpt.site/

**Public source:** https://github.com/Jameslovecs/never-met

## What works

- Three original short stories, each with two distinct endings and a small still-life illustration.
- A quiet editorial design: paper-white pages, serif typography, and an uncluttered story list.
- Reader choices change the story; revisit the decision to discover the other ending.
- A personal bookshelf with favorites, reading progress, and ending counts.
- Local reading notes, automatically saved and exportable as a UTF-8 text file.
- Day/night reading modes and three font sizes. The home page and bookshelf use the light paper theme; a previously saved night-mode choice remains available in the reader.
- Mobile layouts, keyboard-accessible controls, focus states, reduced-motion support.
- Direct story links: `/#read/weather`, `/#read/letter`, `/#read/memory`.

This is a complete curated fiction MVP, not a live AI chatbot. All narrative branches are authored ahead of time. Fictional AI feelings are a literary device, not claims about machine consciousness. Stories were created with AI assistance; illustrations are original SVGs included in source.

## Run locally

Requires Node.js 20+. No package installation, API key, account, or database is required.

```sh
git clone https://github.com/Jameslovecs/never-met.git
cd never-met
npm start
```

Open http://127.0.0.1:4173. Set `PORT=4200 npm start` to use another port. The development server binds only to the local machine.

```sh
npm test
```

The six built-in Node tests validate every story branch, distinct reachable endings, and recovery from invalid saved paths.

## Project layout

```text
dist/
  index.html        App shell, metadata, about/privacy dialog
  app.js            Hash routing, reading, bookshelf, local storage, note export
  stories.js        Original story graphs and saved-path validation
  art.js            Inline vector cover illustrations
  style.css         Responsive layouts and reading themes
  favicon.svg
  social.png        Share card
scripts/serve.mjs   Dependency-free development server
scripts/social.py  Optional share-card generator (requires Pillow)
tests/             Story graph checks
.openai/hosting.json  Sites static hosting configuration (not a credential)
```

The `dist` directory is intentionally the source **and** deployment directory. There is no build step or bundled framework. Edits are ready to serve.

## Add a story

Add an object to `dist/stories.js`, following an existing entry. Give it a unique `id`, title, category, intro, quote, technical note, and node graph. The current reader expects four sections per path: introduction → choice → consequence → ending. Each choice has a `text` and `next` node ID; final nodes have `ending: true`. Tests enforce two distinct endings per story. Use the existing cover styles or add a vector cover in `dist/art.js`.

Keep story IDs and node IDs stable across revisions so existing reading progress remains valid.

## Hosting and updates

The live site is published as static files through Sites. `.openai/hosting.json` records the hosting project and `dist` directory. To update that deployment, use Sites' source synchronization and save-version/deploy flow with the existing project ID. Source-repository credentials must remain ephemeral and never be committed.

The app is portable: upload the contents of `dist/` to any static HTTPS host. Hash routing works without server rewrite rules. A GitHub Pages workflow is supplied under `.github/workflows/pages.yml`, triggered manually with **Actions → Deploy GitHub Pages → Run workflow** after enabling **Settings → Pages → Source: GitHub Actions**. It publishes `dist/` directly. GitHub Pages can host public repositories without a paid plan. Update the absolute `og:url` and `og:image` values in `dist/index.html` when moving to another canonical domain.

No paid API, analytics, subscription, billing integration, or custom domain has been enabled by this project. Hosting is subject to the provider's free/included allowances; do not enable a paid plan without the owner's approval.

## Privacy and security

- No client API keys, tokens, third-party scripts, remote fonts, analytics, or form submissions.
- Reader data stays in browser `localStorage` under `never-met-v1` and is not sent by the app to a server. Hosting providers may still keep standard access logs.
- Notes are escaped before rendering; imported saved progress is validated against the story graph.
- Clearing site data removes progress and notes. There is no cloud sync or recovery. Export notes before changing devices.
- If browser storage is unavailable, the app retains state in memory and displays a warning; notes remain exportable during that session.
- Story sharing shares a story URL, never the private note.
- Never put secrets in `dist/`: every file there is public.

## Verification

See [TESTING.md](TESTING.md) for the release checks and manual reproduction steps.

## Current limits

- Novel-style illustrated interactive stories; not a sequential comic creator.
- Three curated stories; no live generation, open-ended conversation, or user publishing.
- Browser-local data only; no accounts, cloud sync, payments, or backend.
- English UI and stories. Native share-sheet support depends on the browser; otherwise the app copies the URL or explains how to share it.

## License

MIT. See [LICENSE](LICENSE).
