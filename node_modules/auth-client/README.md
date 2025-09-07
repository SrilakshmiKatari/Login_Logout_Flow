# React + Node + SQLite Auth (Sessions)

A small example implementing register, login, session (cookie) auth, and logout. Passwords hashed with **bcryptjs**. SQLite used for both users and the session store.

## Features
- Register (prevents duplicate emails)
- Login / Logout
- Session-based auth via `express-session` + `connect-sqlite3`
- "Stay logged in" handled by HTTP-only cookie
- Protected route (`/api/secret`) and client-side `/dashboard`

## Getting Started

### 1) Clone & Install
```bash
git clone <your-repo-url> react-node-sqlite-auth
cd react-node-sqlite-auth
cp .env.example .env
npm install
```

### 2) Run Dev Servers
Start **backend** (port 4000) and **frontend** (port 5173):
```bash
npm run dev
```
Open http://localhost:5173

> If you run server separately: set `CLIENT_ORIGIN=http://localhost:5173` in `.env`.

### Environment
```
SESSION_SECRET=change-me
CLIENT_ORIGIN=http://localhost:5173
PORT=4000
NODE_ENV=development
```

## API (Server)
- `POST /api/register` { email, password }
- `POST /api/login` { email, password }
- `POST /api/logout`
- `GET  /api/me` -> `{ user: {id, email} | null }`
- `GET  /api/secret` (auth required)

## Deployment Notes
- **Backend**: Deploy to Render/Railway/Fly/Heroku-alike. Configure env vars there. Ensure `NODE_ENV=production` so cookies use `SameSite=None; Secure` over HTTPS. Set `CLIENT_ORIGIN` to your frontend URL.
- **Frontend**: Deploy to Vercel/Netlify/Static hosting. Create an env `VITE_API_URL` pointing to your deployed server (e.g. `https://your-server.onrender.com/api`).
- **CORS/Cookies**: Cross-site cookies require HTTPS and `SameSite=None; Secure`. Our server toggles these automatically when `NODE_ENV=production`.

## Database
- SQLite file `server/users.sqlite` is created automatically with `users` table per `schema.sql`.
- Sessions stored in `server/data/sessions.sqlite`.

## Common Issues
- **CORS or cookies not sent**: Verify `CLIENT_ORIGIN`, `VITE_API_URL`, and that you are on HTTPS in production.
- **Duplicate email**: You’ll get `409` from `/api/register`.
