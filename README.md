# Creative Digital — Storefront

Static storefront for the general digital-products store "Creative Digital".
Plain HTML + CSS + JS, no build step, no framework. Works as-is on GitHub Pages.

## Files

- `index.html` — homepage (hero, categories, products, how-it-works, footer)
- `styles.css` — all styling
- `products.js` — **the whole catalogue: names, descriptions, images and ALL PRICES live here**
- `assets/` — the 12 product designs (6 SVG + 6 PNG) + 2 bundle preview images

## Prices (edit in products.js only)

- Single designs: **$3** each (12 products)
- Complete SVG Bundle (all 6 SVGs): **$9**
- Complete Colorful Prints Bundle (all 6 PNGs): **$12**

## Buy buttons

All Buy buttons currently link to the Payhip store homepage:
`https://payhip.com/Otoukimt` (open in a new tab).
After each product is uploaded to Payhip, replace its `buyUrl` in
`products.js` with that product's own Payhip link.

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `creativedigitalshop`) and push this folder's contents to it.
2. Repo → Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`.
3. The site will be live at `https://<username>.github.io/<repo>/`.

## Custom domain (only AFTER buying creativedigital.shop)

1. In the repo, add a file named `CNAME` containing exactly: `creativedigital.shop`
2. In the domain registrar's DNS, point the domain to GitHub Pages
   (A records to GitHub's Pages IPs, or a CNAME to `<username>.github.io`).
3. In repo Settings → Pages, set the custom domain and enforce HTTPS.

## Adding a new category / product

1. Add the file to `assets/`.
2. Add one entry to `PRODUCTS` in `products.js` (copy an existing entry).
3. If the category is new, add it to the `CATEGORIES` array in `index.html`
   (status `"live"` once it has products, `"soon"` before that).
