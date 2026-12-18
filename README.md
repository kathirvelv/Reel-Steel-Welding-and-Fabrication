# Reel Steel Welding & Fabrication

A responsive 3-page React website for **Reel Steel Welding and Fabrication** in **Smithfield, NC** — built with Vite, React 19, and React Router.

## Pages

1. **Home (`/`)** — Hero showcase, core metalcraft categories, mobile on-site welding overview, commercial contractor credentials, craftsmanship process, and Johnston County service area.
2. **Custom Fabrication & Handrails (`/fabrication`)** — Filterable metalcraft portfolio (Driveway Gates, Handrails, Staircases, Farm & Equipment Repairs) with project spec lightbox modal, materials & finish specifications, mobile welding rig capabilities, and contractor credentials.
3. **Request Quote (`/quote`)** — Custom fabrication quote form with drag-and-drop **drawing/spec file upload** (PDF, PNG, JPG, SVG, DWG, DXF), live file list management, client-side validation, instant submission confirmation summary, and 1-tap Call/Text access.

## Key Features

- Custom **Reel Steel** SVG brand logo mark + generated high-resolution emblem
- Fully aligned sticky navigation bar with active route indicators and responsive mobile drawer
- Persistent 1-tap **Call** (`tel:+19198790029`) and **Text** (`sms:+19198790029`) buttons across desktop and mobile
- Filterable portfolio showcase with interactive specification modal
- Interactive quote form with drawing/spec upload support
- Ready for GitHub push and Vercel SPA deployment (`vercel.json` included)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub & Vercel

```bash
git init
git add .
git commit -m "Initial commit: Reel Steel Welding and Fabrication website"
git branch -M main
git remote add origin https://github.com/<your-username>/reel-steel-welding.git
git push -u origin main
```

Then import the GitHub repository in [Vercel](https://vercel.com/new) — `vercel.json` automatically configures the Vite build and SPA route rewrites for `/`, `/fabrication`, and `/quote`.

## Contact

- **Business:** Reel Steel Welding and Fabrication
- **Location:** Smithfield, NC (Johnston County & Eastern NC)
- **Phone / Text:** (919) 879-0029
