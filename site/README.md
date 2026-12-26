# Resume site source

React 19, Vite and [Astryx](https://github.com/facebook/astryx). GitHub Pages serves the built copy in the repo root.

```bash
npm install
npm run dev      # local preview
npm run build    # writes dist/, with the resume text already in index.html
npm run deploy   # builds, then replaces the built files in the repo root
```

- `src/content.ts` holds every word of the resume.
- `src/theme.ts` holds the Astryx theme.
- `src/art.tsx` holds the security drawings. Their animations are the `a-` classes in `src/site.css`.

## The PDF resume

`npm run resume` fills `resume.template.tex` from `src/content.ts` and typesets it with `pdflatex`. It needs TeX Live with `texlive-latex-extra` and `texlive-fonts-extra`.

You don't need LaTeX on your own computer: when a change under `site/` is pushed, the "Rebuild site and PDF" GitHub Action rebuilds both and commits the result.
