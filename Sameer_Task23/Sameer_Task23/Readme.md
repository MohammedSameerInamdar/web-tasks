# Greenwood Public Library Website

## Project Overview
A minimal, editorial-style landing page for the Greenwood Public Library, built with HTML and the Tailwind CSS CDN only.
No other CSS framework and no custom fonts are used.

Sections of the page:
1. Sticky navbar with backdrop blur, "Open Sat" badge, animated underline links and a "Visit Us" pill button
2. Hero with large light-weight headline, two CTA buttons, feature image and a 4-column stats row
3. Sections grid (6 cards) with a different background colour on hover for each card
4. Gallery 2x2 grid with image zoom on hover and a floor/location tag
5. Values bento grid with column spans and pastel cards
6. About text in newspaper style columns (`columns-1 sm:columns-2`)
7. Membership cards (Basic, Student, Family) with image headers and a "Popular" badge
8. Testimonial with a grayscale avatar that turns to colour on hover
9. Contact block with a tinted background, opening hours and two buttons
10. Events grid with 4 cards
11. Multi-column footer with social icon circles

## Tailwind Features Used
- `sticky`, `backdrop-blur-md`, `after:` pseudo-element underline (`after:w-0 hover:after:w-full`)
- `group` and `group-hover` for colour changes and image zoom (`group-hover:scale-105`)
- `overflow-hidden`, `rounded-lg`, `max-w-7xl`
- `transition-all`, `transition-colors`, `transition-transform`
- `brightness-95`, `grayscale hover:grayscale-0`
- Extended Tailwind config for a custom `fade-up` animation and keyframes (staggered with animation delays in the hero)

## How to Run
Open `index.html` in a browser. Internet is needed because Tailwind is loaded from the CDN.

## Folder Structure
- index.html
- images/ (all photos)
- Readme.md
