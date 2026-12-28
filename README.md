# Royal Concept Interiors

A responsive interior design & turnkey studio website featuring portfolio filtering, service details, direct owner contact buttons (Call, WhatsApp, Email, Copy, Google Business Profile), and a validated consultation brief builder.

## 1. Update Owner Contact Details

Open `src/config/business.ts` and replace the placeholder phone, WhatsApp number, email, and hours with the owner's verified details from the Google Business Profile:

- `phoneDisplay` — Formatted display number (e.g. `+91 98XXX XXXXX`)
- `phoneRaw` — Dialable number for `tel:` links
- `whatsappNumber` — Digits only with country code (e.g. `9198XXXXXXXX`)
- `email` — Owner email for `mailto:` inquiries
- `googleProfileUrl` — Pre-configured to `https://share.google/ugdy5gYs6cl7hB3OL`

## 2. Publish on GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your repository, go to **Settings → Pages → Build and deployment**.
3. Under **Source**, choose **GitHub Actions**.

The included `.github/workflows/deploy-pages.yml` automatically builds pure static HTML, CSS, and JS into `dist/` (with relative asset paths) and publishes it online on every push to `main`.

## 3. Local Preview

```bash
npm install
npm run dev
```

To build the static HTML/CSS/JS bundle manually:

```bash
npm run build
```
