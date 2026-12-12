# Backend and admin panel

Needs Node 22 or newer. No packages to install.

1. Copy `.env.example` to `.env` and set `ADMIN_PASSWORD` (10+ characters).
2. `cd backend` then `npm start`
3. Admin panel: http://localhost:4000/admin/
4. In another terminal, run the website (`npm run dev`) and open http://localhost:3000/customise

Data is stored in `backend/data/` (first run is filled from `seed.json`). `store.mjs` is the only file
to change when moving to a database.

## Going live
- Host this folder and `admin/` together on a server with a persistent disk (not Vercel).
- Use HTTPS. The website uses `https://gift.stride-events.net` as its production backend URL by default; override it with `NEXT_PUBLIC_API_URL` if needed. On the backend host, set `SITE_ORIGIN` to your website origin for CORS (comma-separate multiple origins). The default and example include localhost and `https://hadiya-gifts.vercel.app`.
- Behind a proxy, the order and login limits apply to the proxy address; adjust `limit()` if needed.

## Product photos
Upload one photo of a WHITE product as a PNG with a transparent background. The website tints it to each colour.
