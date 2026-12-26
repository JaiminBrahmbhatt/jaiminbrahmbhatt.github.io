# Resume site source

React 19, Vite and [Astryx](https://github.com/facebook/astryx). GitHub Pages serves the built copy in the repo root.

```bash
npm install
npm run dev      # local preview
npm run build    # writes dist/, with the resume text already in index.html
npm run deploy   # builds, then replaces ../index.html and ../assets
```

- `src/content.ts` holds every word of the resume.
- `src/theme.ts` holds the Astryx theme.
- `src/figures.ts` holds the drawings. Each uses the same 88 strokes, so any one can turn into another.
