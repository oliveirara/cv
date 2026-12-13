# Renan Alves de Oliveira — CV website

Source of [oliveirara.github.io/cv](https://oliveirara.github.io/cv/).

- [`/cv/`](https://oliveirara.github.io/cv/) — industry page: experience, projects, skills, patents, education.
- [`/cv/research/`](https://oliveirara.github.io/cv/research/) — research page: publications, research experience, talks, teaching, awards, service.
- [`CV.pdf`](https://oliveirara.github.io/cv/CV.pdf) (resume), [`CV-academic.pdf`](https://oliveirara.github.io/cv/CV-academic.pdf) and [`CV.md`](https://oliveirara.github.io/cv/CV.md).

The pages, the Markdown and the PDFs are generated from a private LaTeX master CV, so do not edit
`src/index.html`, `src/research/index.html` or `public/CV.*` by hand. Only `src/styles.css`,
`public/` assets and the build configuration are edited here.

Plain HTML and CSS, built with [Vite](https://vite.dev/) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev      # http://localhost:3000/cv/
npm run build    # writes dist/
```
