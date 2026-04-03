# Gaming og Unge

A Danish educational website about gaming and youth — covering the positive effects of gaming and prevention of gaming addiction. Built with React and deployed on Cloudflare Workers.

## New Here?

Check out the **[Getting Started Guide](docs/getting-started.md)** — it walks you through installing everything from scratch (no coding experience needed).

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router
- **Build:** Vite 8
- **Hosting:** Cloudflare Workers
- **Styling:** CSS (no framework)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (for deployment)

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Opens at `http://localhost:5173/`.

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Deploy to Cloudflare Workers

1. Log in to Cloudflare:

   ```bash
   wrangler login
   ```

2. Deploy:

   ```bash
   wrangler deploy
   ```

The site will be available at `https://gaming-og-unge.<your-subdomain>.workers.dev/`.

## Lint

```bash
npm run lint
```

## Project Structure

```text
src/           → React frontend (pages, styles, assets)
worker/        → Cloudflare Worker entry point
public/        → Static assets
index.html     → HTML entry point
wrangler.jsonc → Cloudflare Workers config
```
