# NorthNest Realty

[![Live demo](https://img.shields.io/badge/Live_Demo-northnest--realty.vercel.app-C8A96B?style=for-the-badge)](https://northnest-realty.vercel.app/)

NorthNest Realty is a **fictional concept project** for a Calgary real-estate lead-generation website. It explores how a premium landing page can help a realtor explain their process, showcase representative properties and guide prospective clients toward a consultation.

This is not a client project and NorthNest Realty is not a real company. All listings, prices and contact details are fictional. The form is a browser-only demonstration and does not transmit or store information.

## Project goal

Create a clear conversion path for a real-estate professional while maintaining an editorial, premium visual style. The primary action is booking a consultation; the secondary action is exploring demo properties.

## Audience

- People planning to buy a home in Calgary
- Homeowners considering a sale
- Property investors exploring Calgary neighbourhoods

## My role

UI implementation and frontend development, including layout direction, responsive behaviour, interaction design, accessibility and browser-side form validation.

## Screenshots

### Desktop

![NorthNest Realty desktop view](screenshots/desktop.png)

### Mobile

![NorthNest Realty mobile view](screenshots/mobile.png)

## Quality checks

Chrome responsive checks were completed at 390 × 844, 375 × 667, 768 × 1024 and 1440 × 900. The final Lighthouse mobile audit scored:

- Performance: 98
- Accessibility: 97
- Best Practices: 100
- SEO: 100
- Largest Contentful Paint: 2.3 s
- Cumulative Layout Shift: 0
- Total Blocking Time: 0 ms

## Features

- Responsive navigation with an accessible mobile menu
- Cinematic hero and clear lead-generation CTAs
- Buyer, seller and investor service pathways
- Fictional property cards with working “Request details” actions
- Demo consultation form with inline validation, loading and success/error states
- Single-open-item accessible FAQ accordion
- Calgary neighbourhood summaries without fabricated statistics
- Local optimized image assets and lazy loading below the fold
- Subtle scroll reveals with `prefers-reduced-motion` support
- Semantic headings, descriptive alternative text and visible keyboard focus states

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

No framework, package installation or build step is required.

## Run locally

```powershell
git clone https://github.com/tk3n-inf0sec/northnest-realty.git
cd northnest-realty
py -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy to Vercel

```powershell
npx.cmd vercel --prod
```

Use the **Other** framework preset, leave the build command empty and keep `.` as the output directory.

## Project structure

```text
northnest-realty/
├── assets/
│   ├── calgary.jpg
│   ├── favicon.png
│   ├── hero.jpg
│   ├── hero-mobile.jpg
│   ├── principles.jpg
│   ├── property-1.jpg
│   ├── property-2.jpg
│   └── property-3.jpg
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
├── index.html
├── README.md
├── script.js
└── styles.css
```

## Image credits

- Hero — [Pexels photo 106399](https://www.pexels.com/photo/gray-and-white-2-storey-house-106399/)
- Aspen Ridge House — [Pexels photo 1396122](https://www.pexels.com/photo/gray-concrete-2-storey-house-1396122/)
- Riverstone Residence — [Pexels photo 259588](https://www.pexels.com/photo/brown-and-white-wooden-house-259588/)
- Lakeview Modern — [Pexels photo 323780](https://www.pexels.com/photo/white-concrete-2-storey-house-323780/)
- Interior/service principles — [Pexels photo 534151](https://www.pexels.com/photo/brown-wooden-kitchen-cabinet-534151/)
- Calgary skyline — [Nataliia Kvitovska on Unsplash](https://unsplash.com/photos/6BX4V6emEU8)

Images remain subject to the [Pexels licence](https://www.pexels.com/license/) and [Unsplash licence](https://unsplash.com/license/).

## Future improvements

- Connect the form to an approved CRM or serverless endpoint with privacy controls
- Add CMS-backed property detail pages
- Add real brokerage compliance content if adapted for a live business
- Add automated accessibility and visual-regression checks
- Create a dedicated social-sharing card after final portfolio branding
