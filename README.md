# [erfanbanaei.ir](https://erfanbanaei.ir/)

Erfan Banaei’s bilingual portfolio. The Persian page is at `/` and the English page is at `/en/`. Both contain the project gallery, résumé, blog and contact links.

## Build and test

Use Node.js 20 or newer. The site has no third-party build dependencies.

```sh
npm run build
```

This regenerates the HTML and favicon, then checks the JavaScript, local assets, project links and redirects in both languages. Run `npm test` to validate the current output without regenerating it.

## Editing the portfolio

- Edit `build.mjs` for the page layout and `content.mjs` for social links, jobs and fallback blog content.
- Edit `portfolio.mjs` and `showcase.mjs` for the gallery and project details.
- Edit `stack.mjs`, `icons.mjs` and `tech-icons.mjs` for skills and icons.
- Keep the CSS, JavaScript, images, fonts and résumé in `dist/`. The build updates generated files in place. Keep this directory when rebuilding.
- Commit source changes together with the regenerated files.

## Hosting

Vercel builds `main` using `npm run build` and serves `dist/`. Old section and project URLs lead to the corresponding location on the new site. The previous Next.js source is preserved on [V3](https://github.com/erfanbanaei/erfanbanaei_ir/tree/V3).
