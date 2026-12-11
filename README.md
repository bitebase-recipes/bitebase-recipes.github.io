# BiteBase — site

Static site for BiteBase (GitHub Pages): home page and privacy policy, Hebrew and English.
No cookies, no analytics, no third-party resources.
The home and privacy pages have no JavaScript. `/r/` runs only our own JavaScript (built from the BiteBase repo), and its Content-Security-Policy blocks all network requests.

- `/` and `/en/` — home page
- `/privacy/` and `/en/privacy/` — privacy policy (linked from Google OAuth consent screen branding)
- `/join/` — family-book invitation page. The join code is inside the link, after `#` (never sent to the server). Buttons: "Open in BiteBase" (`bitebase://join#<code>`, the app only fills its join screen) and "Copy code" (for the portable version). Hand-written HTML/JS/CSS, no build; CSP without `connect-src`, `noindex`.
- `/r/` — recipe-link page. The recipe is inside the link, after `#` (never sent to the server). The page decodes and shows it in the browser; no network (CSP without `connect-src`), `noindex`. Built by `npm run build:r` in the BiteBase repo (`webui/frontend/dist-web/r/`) and copied here as is.
