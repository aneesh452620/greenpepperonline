# Green Pepper — creative agency website

A responsive React website built with the Next.js App Router, TypeScript, and Tailwind CSS v4. The visual system pairs the supplied Green Pepper logo with fresh green, dark ink, and editorial typography.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if your execution policy blocks `npm.ps1`.

## Build

```bash
npm run typecheck
npm run build
```

The project exports a static website to `out/`. Deploy that folder to any static host, or import the project into a Next.js-compatible hosting provider. `next start` is not used for a static export; preview it with a static web server.

## What’s included

- Sticky navigation and accessible mobile menu
- Custom graphic hero and animated brand motifs
- About and brand values
- Three sticky stacking service cards
- Responsive concept-work gallery
- Client logo placeholder wall
- Testimonial carousel with clearly labelled sample copy
- Validated project enquiry form
- Modern footer, keyboard focus states, and reduced-motion support

The service cards use native CSS sticky positioning. They switch to normal document flow on short viewports and when reduced motion is preferred so that all content remains reachable.

## Update the content

- `src/lib/content.ts`: agency email, service descriptions, testimonial content
- `src/app/page.tsx`: page copy, concept projects, client wall, and components
- `src/app/globals.css`: colours, layouts, artwork, breakpoints, and animation
- `src/app/layout.tsx`: page title and description
- `public/green-pepper-logo.png`: supplied logo, copied unchanged

Client logos, testimonials, and the portfolio concepts are illustrative, not claims about real engagements. Replace them with approved content before launch. All other graphic artwork is generated directly in CSS and SVG; there are no external image or font requests.

## Contact behaviour

The form validates name, email, and a project description, then opens the visitor’s default email application with a prefilled message addressed to **callgreenpepper@gmail.com**. The visitor sends the email themselves. No messages are sent or stored by a server. A direct email link is also provided. If you later want in-page delivery, connect a server-side email provider and add abuse protection.
"# greenpepperonline" 
