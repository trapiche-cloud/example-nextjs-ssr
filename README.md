# example-nextjs-ssr

A server-side counter app built with [Next.js](https://nextjs.org/) in SSR mode (App Router + API routes), ready to deploy on [Trapiche](https://trapiche.cloud).

## Deploy on Trapiche

1. Push this repo to your GitHub account
2. Go to [trapiche.cloud](https://trapiche.cloud) and create a new deployment
3. Select this repository — Trapiche detects Next.js SSR automatically
4. Done. Runs in a Docker container managed by Trapiche.

## Detection

Trapiche detects this as a **Next.js SSR** app via `"next"` in `package.json` without `output: 'export'`.
The `next.config.js` sets `output: 'standalone'` for containerized deployment.
- Deploy mode: **SSR / Docker**
- Build command: `npm run build`
- Start command: `npm start` → `node server.js`

## Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```
