# E2E Cyber Solutions

Production-ready marketing site + contact backend for E2E Cyber Solutions (Birmingham, UK).

## Stack
- Frontend: React 19 + Vite, React Router, GSAP, Three.js (`@react-three/fiber`)
- Backend: Node/Express (helmet, cors, rate limit, express-validator, Nodemailer)
- Storage fallback: local JSON (`server/data/enquiries.json`) with a swappable storage layer

## Setup
```bash
npm install
cd server && npm install && cd ..
cp .env.example .env
cp server/.env.example server/.env   # optional (server also reads root .env)
```

## Development
```bash
# terminal 1 (API)
cd server && npm run dev

# terminal 2 (client, proxies /api -> :5000)
npm run dev
```
Open `http://localhost:5173`.

## Build & production (single path)
```bash
npm run build        # generates sitemap/robots + builds client to /dist
npm run start        # serves API + dist on PORT (default 5000)
# or
npm run start:prod
```

## Environment variables
Root/server `.env` (see `.env.example`):
- `PORT` (default 5000)
- `NODE_ENV`
- `CLIENT_URL` (comma-separated allowed origins for CORS)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (leave blank to simulate SMTP-disabled; enquiries still saved)
- `MAIL_TO` (default `info@e2ecybersolutions.com`)
- `VITE_SITE_URL` (used for SEO canonical/sitemap, default `https://www.e2ecybersolutions.com`)

## Editing content
- `src/data/content.js` — home/brand copy, stats, process, work placeholders, contact details.
- `src/data/pages.js` — About/Contact page copy, hours, budget ranges.
- `src/data/services.js` — service categories + all service detail content (slugs drive routes/mega-menu/sitemap).
- Images/assets: put files in `public/` (referenced as `/...`). Home process/work images use paths from `content.js`; add real images to `public/process/` or `public/work/` and set the `image` fields. Missing images fail gracefully (hidden, gradient fallback).

## Swapping project/work images
1. Add optimized images to `public/work/` (WebP preferred) and/or `public/process/`.
2. Update `content.work.projects[].image` and `content.process.steps[].image` in `src/data/content.js`.
3. Keep meaningful `alt`/titles; set real dimensions where possible to avoid CLS.

## Deploy

### Render (single web service)
- Build command: `npm install && cd server && npm install && cd .. && npm run build`
- Start command: `npm run start`
- Set env vars from `.env.example`. Set `NODE_ENV=production` and `VITE_SITE_URL` to your domain.

### VPS + Nginx
```bash
npm install && (cd server && npm install) && npm run build
# run with a process manager
PORT=5000 NODE_ENV=production npx pm2 start server/index.js --name e2e
```
Nginx reverse proxy (HTTPS via certbot):
```nginx
server {
  server_name e2ecybersolutions.com www.e2ecybersolutions.com;
  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

### Docker
```bash
docker build -t e2e-cyber --build-arg VITE_SITE_URL=https://www.e2ecybersolutions.com .
docker run -p 5000:5000 --env-file .env e2e-cyber
```

## Notes
- Three.js scenes are lazy-loaded, mount only when in view, and pause when the tab is hidden. Heavy shaders/custom cursor are disabled on touch/reduced-motion devices.
- Contact/newsletter forms POST to `/api/contact` and `/api/newsletter` (rate-limited, honeypot, validated). With SMTP disabled, the API returns a clear error but the enquiry is saved to `server/data/enquiries.json`.
