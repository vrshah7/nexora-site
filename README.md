# Nexora Partners – Website Package

This folder contains a production‑ready one‑page site for **Nexora Partners** with your logo and tagline **“Next happens here”**.

## Files
- `index.html` – main page
- `styles.css` – site styles (navy + gold theme)
- `script.js` – small JS for scroll reveal and a mailto contact action
- `assets/logo.png` – your logo
- `assets/favicon.png` – favicon

## Make the contact form send to your email
Right now the form opens your email client (mailto). To make submissions go directly to your inbox without opening an email app, pick one of these options:

### Option A: Simple mailto
1. Open `script.js`.
2. Replace `vrshah@example.com` with your real email address (e.g., `vrshah@yourdomain.com`).

### Option B: Form backend (Formspree or similar)
1. Create a free endpoint at a service like Formspree or Basin.
2. Replace the `submit` handler in `script.js` with a `fetch()` POST to that endpoint.
3. Update the button text on success/failure.

## How to host (5‑minute options)
- **GitHub Pages (Free):**
  1. Create a repo called `nexora-site` and upload these files.
  2. In repo settings → Pages → set Source to `main` and folder to `/root`.
  3. Your site will be live at `https://<your-username>.github.io/nexora-site`.

- **Netlify (Free tier):**
  1. Drag‑and‑drop this folder into the Netlify dashboard.
  2. It auto‑deploys with a free domain; you can add a custom domain later.

- **Any shared hosting:**
  1. Upload the contents of this folder to `public_html` (or `/var/www/html`).

## Customize
- Update text in `index.html` under the About/Services sections.
- Replace the hero background image URL in `styles.css` if you prefer another image.
- Swap colors by editing CSS variables at the top of `styles.css`.

---
Need help wiring a server email endpoint or adding pages (Careers, Insights, etc.)? Just ask!