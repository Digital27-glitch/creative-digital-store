# Creative Digital — store

A general digital-products store, plain static files for GitHub Pages.
No build step, no framework.

## Live site

https://digital27-glitch.github.io/creative-digital-store/

## Structure

- `index.html` — home (hero + search, category grid, featured products, how it works)
- `categories/index.html` — all 14 categories
- `categories/<slug>/index.html` — one page per category (live ones list products
  with sorting; the rest are "coming soon" pages)
- `products/<slug>/index.html` — one page per product (gallery, price, buy button,
  what's included, related products)
- `bundles/index.html` — bundles coming soon (no bundles yet)
- `about.html`, `contact.html`, `license.html`, `faq.html`, `search.html`
- `products.json` — the single catalogue data file (products + categories)
- `assets/` — product images; `assets/categories/` — 14 real category photos
- `styles.css` — all styles (teal/saffron palette, responsive, hamburger under 800px)

## How to add a product

1. Add the product to `~/workspace/build-store.py` (PRODUCTS list) — or edit
   `products.json` directly for a quick change.
2. Run `python3 ~/workspace/build-store.py` to regenerate all pages.
3. Re-upload the changed files to the `creative-digital-store` repo
   (the deploy script fetches each file's sha, so updates work).

## Buying

- Every product uses the Payhip embed button
  (`payhip.js` + `payhip-buy-button`, `data-theme="none"`, `data-product="KEY"`):
  the buyer checks out in a window on this site, one product at a time.
  (Note: in practice Payhip's script currently redirects the buyer to
  payhip.com to pay — verified live, even on Payhip's own help page.
  The checkout page itself is professional and delivery is automatic.)
- No multi-item cart exists — that is a Payhip limitation, not a bug.

## Deploy to GitHub Pages

Repo: `Digital27-glitch/creative-digital-store`, branch `main`, folder `/ (root)`.
Pages source: Deploy from a branch, Branch: `main`, Folder: `/ (root)`.

## Custom domain (only AFTER buying creativedigital.shop)

1. In the repo, add a file named `CNAME` containing exactly: `creativedigital.shop`
2. In the domain registrar's DNS, point the domain to GitHub Pages
   (A records to GitHub's Pages IPs, or a CNAME to `<username>.github.io`).
3. In repo Settings → Pages, set the custom domain and enforce HTTPS.
