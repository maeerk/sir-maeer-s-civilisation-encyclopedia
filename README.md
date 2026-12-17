# Sir Maeer's Civilisation: the encyclopedia

The public reference for the game's mechanics (the original 1991 rules, without the game's own extensions), built with [VitePress](https://vitepress.dev/) 2.0 (alpha).

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173/sir-maeer-s-civilisation/

- Articles are Markdown files under `docs/`.
- To add one, create the file and list it in `docs/.vitepress/sections.ts`.
- Pushing to `main` publishes the site with GitHub Pages (Settings → Pages → Source: GitHub Actions).
- This repository is public: keep the game's code and private material out of it.
