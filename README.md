# Ekin Yıldız — Interactive Portfolio & CV

Modern, responsive, dark-mode (anthracite / midnight blue) glassmorphism developer portfolio & interactive CV hosted on GitHub Pages at `https://ekinyildizw.github.io/`.

## Quick Customization

Open `script.js` and edit the `SITE_CONFIG` object at the very top of the file to update your links in one place:

```js
const SITE_CONFIG = {
  tudyGamingHub: "[RENDER_LINKIN]", // Replace with your live Render URL
  github: "https://github.com/ekinyildizw",
  githubLabel: "github.com/ekinyildizw",
  linkedin: "https://linkedin.com/in/ekinyildizw",
  linkedinLabel: "linkedin.com/in/ekinyildizw",
  emailAddress: "ekin.yildiz@example.com",
};
```

> Note: You can also directly find & replace `[RENDER_LINKIN]` in `index.html` and `script.js`.

## Features

- Dark anthracite & midnight blue glassmorphism aesthetic with cursor spotlight and smooth scroll animations
- Instant **TR / EN** language toggle (Turkish default, persisted in `localStorage`)
- Prominent **Tudy Gaming Hub** CTA buttons in navigation, Hero, and Projects
- Interactive CV layout with print-to-PDF support (`@media print`)
- One-click email copy with toast notification
- Zero build step — pure HTML, CSS, and vanilla JavaScript ready for GitHub Pages
