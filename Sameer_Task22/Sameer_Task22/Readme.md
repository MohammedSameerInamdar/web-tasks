# Tailwind Hero Landing Page - Project Workspace

## Project Overview
A hero landing page for "Project", a digital workspace platform with AI tools.
Built only with Tailwind CSS (CDN) and no custom CSS, to practice positioning utilities.

Parts of the page:
- Sticky navbar (logo, Product, Solutions, Resources, Pricing, Log in, "Get AI free" button)
- Hero section with light orange to white gradient, centered headline, paragraph and two CTA buttons
- Dashboard preview image with 3 floating cards (Tasks, Project Status, Team Activity)
- Fixed chat widget at the bottom-right corner

## Tailwind Positioning Utilities Used
- `sticky top-0 z-50` for the navbar
- `relative` and `absolute` for the CTA buttons, dashboard image and floating cards
- `fixed bottom-6 right-6 z-50` for the chat widget
- `z-index`, `shadow`, spacing (`p-`, `m-`) and color (`bg-`, `text-`) utilities

## How to Run
Open `index.html` in a browser. Internet is needed because Tailwind is loaded from the CDN.

## Folder Structure
- index.html
- style.css
- script.js
- images/ (dashboard image and user avatars)
- Readme.md
