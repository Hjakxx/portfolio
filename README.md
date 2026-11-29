# Harshit Jakati | Developer Portfolio

[Open the portfolio](https://hjakxx.github.io/portfolio/) · [View my résumé](./Harshit_Resume.pdf)

Explore my projects, publications, education, and technical skills in a browser workspace inspired by VS Code. Select a file in the Explorer to open its tab, or type `help` in the terminal to discover the available commands.

## Run locally

From the repository root, start a static server with `python -m http.server 8000`, then open <http://localhost:8000>. The browser loads React and Google Fonts from CDNs.

## Edit the site

| Files | Purpose |
| --- | --- |
| `index.html` | Entry point and script loading order |
| `sections.jsx`, `sections.js` | Portfolio content and its browser-ready JavaScript |
| `app.jsx`, `app.js` | Workspace interactions and their browser-ready JavaScript |
| `styles.css`, `mobile.css` | Desktop layout and small-screen styles |

When changing JSX, update the matching JavaScript file before publishing. GitHub Pages serves the repository root from `main`.

Workspace design inspired by [Carlos Manuel Hernández’s portfolio](https://github.com/cmhh22/portfolio-vsc).
