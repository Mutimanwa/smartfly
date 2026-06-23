# Smartfly Backend

Minimal Express + Mongoose API for Smartfly (local development).

Quick start

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. From `backend/` install deps: `npm install`
3. Seed sample data: `node seed.js`
4. Start dev server: `npm run dev` (requires `nodemon`)

API endpoints

- `GET /api/vols` - list vols
- `POST /api/vols` - create vol
- `POST /api/auth/register` - register
- `POST /api/auth/login` - login
