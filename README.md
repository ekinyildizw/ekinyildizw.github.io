# Ekin Yıldız — Interactive Portfolio & CV

Modern, spacious, responsive developer portfolio & interactive CV hosted on GitHub Pages at `https://ekinyildizw.github.io/`.

## Quick Customization

Open `script.js` and edit the `SITE_CONFIG` object at the top of the file to update your links in one place:

```js
const SITE_CONFIG = {
  tudyGamingHub: "https://tudyhub.onrender.com",
  github: "https://github.com/ekinyildizw",
  githubLabel: "github.com/ekinyildizw",
  linkedin: "https://linkedin.com/in/ekinyildizw",
  linkedinLabel: "linkedin.com/in/ekinyildizw",
  emailAddress: "ekin.yildiz@example.com",
};
```

## Features

- **Dark / Light Mode Toggle** (default: Dark Anthracite / Midnight Blue, off-white crisp Light Mode, persisted in `localStorage`)
- **TR / EN Language Switcher** (Turkish default, full bilingual support persisted in `localStorage`)
- **Rich Visual Project Previews** (live multiplayer room mockup for Tudy Gaming Hub, Paper API + SQLite GUI preview for TudyProjects, and 3D wireframe Godot lobby banner)
- Subtle animated ambient mesh glow, dot-matrix texture, cursor spotlight hover, and scroll-reveal animations
- Zero build step — pure HTML5, CSS3, and vanilla JavaScript ready for GitHub Pages
