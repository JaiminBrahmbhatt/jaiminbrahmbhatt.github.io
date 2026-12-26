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
- `src/art.tsx` holds the security drawings. Their animations are the `a-` classes in `src/site.css`.
