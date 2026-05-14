# Cool Mini Project — Lightsaber Builder

A React + TypeScript website for building a custom lightsaber:

- Mix and match emitter, switch, hilt, and pommel parts
- Add optional attachments
- Stack extra grip segments
- Toggle double-sided blades
- Pick a custom blade color

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages deployment

Deployment is configured with GitHub Actions in:

`.github/workflows/deploy-pages.yml`

The Vite base path is automatically set to `/Cool-Mini-Project/` during GitHub Actions builds.
