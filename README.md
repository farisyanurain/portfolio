# Farisya Nur'Ain — Digital Portfolio

A personal portfolio built with Next.js App Router, React, and TypeScript. It includes home, about, academics, projects, experience, and contact pages.

## Run locally

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Next.js (usually `http://localhost:3000`).

Create a production build and run it with:

```sh
npm run build
npm start
```

## Routes

- `/` — Home
- `/about` — About
- `/academics` — Academics
- `/works` — Projects
- `/experience` — Experience
- `/contact` — Contact

Each route in `app/` is a TypeScript React page. Edit the TSX routes for site content. Existing interactions stay in the shared `js/app.js` file. Shared styles are generated from `src/input.css` into `css/styles.css`; `npm run dev` and `npm run build` generate the stylesheet and sync the interaction script into Next's `public/js` assets.
