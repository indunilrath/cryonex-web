# Cryonex website

A responsive, single-page website for Cryonex — A Division of INWORLD Holding (Pvt) Ltd.

## Files

- `index.html` — page structure and editable website content
- `styles.css` — responsive black / crimson design system
- `script.js` — mobile navigation, package selection and inquiry-form behaviour
- `assets/` — supplied logo, cropped brand mark and favicon

## Preview locally

Open `index.html` in a modern browser. For a more reliable local preview, run a static server from this folder, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. Replace `[Your Email]` and `[Your WhatsApp / Phone]` in `index.html` with the official Cryonex contact details.
2. Set `CONTACT_EMAIL` at the top of `script.js`. When set, form submission opens the visitor's default email app with the project brief prepared. When left blank, the form copies the brief to the clipboard and explains that the email handoff is not configured.
3. Replace the three portfolio concept studies with approved client projects when available. They are explicitly labelled as concept studies and do not claim real client outcomes.
4. Confirm the final package inclusions and any terms before accepting orders. The displayed package prices and add-on prices match the supplied brief; Starter and Growth carry the supplied 30% discount label.
5. Connect a hosted form service or backend if you need direct server-side form delivery rather than the email-app handoff.

## Hosting

The site is static and can be deployed to Netlify, GitHub Pages, Cloudflare Pages or standard web hosting. Upload the contents of this folder while keeping the `assets` directory in place.
