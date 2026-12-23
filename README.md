# Bobur IV

A long-form, animation-rich showcase website built with plain HTML, CSS, and JavaScript, styled with a warm golden-hour palette (terracotta, sand, ocean teal, and charcoal) and instant **RU / EN** language switching.

## Features

- **Bilingual Switch (RU / EN):** Toggle interface and section text live in the top navigation bar without reloading the page.
- **Scroll Animations & Progress Bar:** Elements fade and slide into view via `IntersectionObserver`, paired with a top scroll progress indicator.
- **Hero Parallax:** Background layers and hero copy shift subtly as you scroll down.
- **Animated Counters:** Metric numbers count up smoothly when scrolled into view.
- **Interactive 3D Card Tilt:** Character and region cards respond to cursor movement with subtle perspective tilt.
- **Responsive Layout:** Adapts across desktop, tablet, and mobile screens.

## Project Structure

- `index.html` — Page sections, navigation, and bilingual text keys
- `index.css` — Color variables, typography, layout grids, and transitions
- `index.js` — Preloader, language switcher, scroll progress, parallax, counters, and card tilt logic
- `README.md` — Project documentation

## Getting Started

1. Place `index.html`, `index.css`, `index.js`, and `README.md` in the same folder.
2. Open `index.html` directly in any modern web browser, or serve the folder with a local development server (such as the VS Code **Live Server** extension).

## Customization

- **Text & Translations:** Edit the `ru` and `en` objects inside `index.js` to update headings, descriptions, or labels.
- **Colors & Spacing:** Adjust CSS custom properties under `:root` in `index.css`.
- **Sections:** Add, reorder, or remove `<section>` blocks in `index.html` and match any `data-i18n` keys in `index.js`.
