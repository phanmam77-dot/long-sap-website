# Long Sap - Land and People of the Borderland

A bilingual (Vietnamese / English), responsive static website prototype for introducing Long Sap, local culture, tourism and local agricultural products.

## Included in this first version

- Responsive homepage and navigation
- About Long Sap section
- Tourism and culture sections
- Local product cards (sample data)
- Sample producer profile
- Order enquiry form that prepares a message for copying
- Vietnamese / English language switch
- Basic SEO metadata
- No paid theme, framework or build step required

## Important content notes

1. Product cards and producer profile are sample content. Replace them with verified products and real producer information only after obtaining consent.
2. The landscape and product photographs are illustrative remote images from Unsplash. They are not represented as verified photographs of Long Sap. Replace them with locally sourced photographs for the public launch and review the applicable image licence/terms.
3. This is an independent community website prototype, not an official government portal. Do not use official government branding or describe it as an official commune website unless formally authorized.
4. The order form does not transmit data to a server. It creates a message that the visitor can copy and send to the seller. A real order-management system, database, seller accounts, payment gateway and shipping integration require a backend and additional setup.
5. Replace the placeholder email link in `index.html` (`hello@example.com`) before publishing.

## Run locally

Open `index.html` in a modern browser. For best results, use a local static server, such as VS Code Live Server.

## Publish free with GitHub Pages

1. Create or sign in to a GitHub account at https://github.com.
2. Create a new public repository, for example `long-sap-website`.
3. Upload all files from this folder (`index.html`, `styles.css`, `app.js`, `config.js`, `README.md`). Keep them in the repository root.
4. Open repository **Settings -> Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. The site will appear at a URL similar to `https://YOUR-USERNAME.github.io/long-sap-website/`.

GitHub Pages is suitable for static sites. Review GitHub's current terms and limits before using it for commercial transactions.

## Publish free with Cloudflare Pages

1. Create an account at https://dash.cloudflare.com.
2. Choose **Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Connect the GitHub repository containing these files.
4. Choose no framework / static HTML. Leave the build command blank and set the output directory to `/` (or the repository root as requested by the current interface).
5. Deploy. Cloudflare will provide a `*.pages.dev` address.

## How to update content

- Text and page layout: edit `index.html`.
- Colors and responsive layout: edit `styles.css`.
- Product cards and bilingual labels: edit the `products` array and `translations` object in `app.js`.
- Contact configuration: edit `config.js`.

For the first version, content updates are made by editing files and uploading the changed files to GitHub. This is not yet a visual CMS. A WordPress or custom admin backend can be added in a later phase.

## Ownership and security

Keep a copy of this source folder and the ZIP archive. Use your own GitHub / Cloudflare accounts, enable two-factor authentication, and do not share passwords. The source code in this delivery is provided for you to modify and deploy. Third-party fonts and photographs remain subject to their respective providers' terms.
