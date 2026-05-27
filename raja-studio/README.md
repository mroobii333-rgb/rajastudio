# Raja Studio — Premium Photography Website

A cinematic luxury single-page website for **Raja Studio** with dark gold aesthetics, glassmorphism UI, GSAP animations, and WhatsApp booking integration.

## Features

- Fullscreen hero with wedding video background
- Camera shutter loading animation
- GSAP scroll reveals, parallax, and counters
- Auto-sliding gallery & testimonial carousel
- Mouse-follow gold glow (desktop)
- Sticky transparent navbar
- Online booking form → WhatsApp
- Floating WhatsApp button
- SEO meta tags & responsive mobile-first layout

## Quick Start

Open `index.html` in a browser, or run a local server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`

## Customize

| Item | File | What to change |
|------|------|----------------|
| Phone / WhatsApp | `js/main.js` | `WHATSAPP_NUMBER` |
| WhatsApp links | `index.html` | `wa.me/919876543210` URLs |
| Email & address | `index.html` | Contact section |
| Pricing (₹) | `index.html` | Pricing cards |
| Instagram | `index.html` | `@rajastudio` links |
| Hero video | `index.html` | `<video>` source URL |
| Map embed | `index.html` | Google Maps iframe `src` |

## Tech Stack

- HTML5, CSS3 (custom properties, glassmorphism)
- Vanilla JavaScript
- [GSAP 3](https://greensock.com/gsap/) + ScrollTrigger + ScrollToPlugin (CDN)

## Deployment

Upload the folder to Netlify, Vercel, GitHub Pages, or any static host. No build step required.

## License

© Raja Studio. All rights reserved.
