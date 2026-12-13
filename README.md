# Amadi Cedar portfolio

Static HTML portfolio for **Amadi Chigaemezu Cedar** (Amadi Cedar). No framework, no dependencies.

## Update the site

1. Edit the content in `_src/data.mjs` (identity, projects, experience, skills, principles).
2. Rebuild every page:
   ```
   node _src/build.mjs
   ```
3. Check it:
   ```
   node _src/qa.mjs
   ```
4. Commit and push. Vercel (or Netlify) redeploys from GitHub automatically.

## Before the first deploy

- Set `site.url` in `_src/data.mjs` to the real domain, then rebuild. It drives canonical URLs, the sitemap and social tags.
- If the URL changes, also update it in `_src/og.html` and regenerate `assets/og.png` (1200×630), e.g. with headless Edge/Chrome:
  ```
  msedge --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=assets/og.png _src/og.html
  ```
- Replace the CV in `cv/Amadi-Chigaemezu-Cedar-CV.pdf` when it changes (keep the file name).

## Structure

```
_src/data.mjs      all content
_src/build.mjs     generates /, /about/, /projects/, /projects/<slug>/, 404.html, sitemap.xml, robots.txt
_src/qa.mjs        checks H1s, images, links, JSON-LD, unique titles/descriptions
assets/            site.css, site.js, favicon, share image
cv/                CV PDF
vercel.json        trailingSlash: true
```

Netlify: publish directory is the repo root, no build command needed (generated HTML is committed).
