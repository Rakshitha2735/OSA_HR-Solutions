# OSA HR Backend (minimal)

This is a tiny Express backend meant to be run locally for development with the `osa-hr-ui` frontend.

Features:
- /api/auth/signup — register a user (returns `{ user, token }`)
- /api/auth/login — login (returns `{ user, token }`)
- /api/health — health check

This backend uses an in-memory store for users and is NOT for production.

Quick start

1. From this folder run:

```powershell
npm install
npm run dev
```

2. The server listens on port 5000 by default. To change port or allowed CORS origin set environment variables `PORT` and `CORS_ORIGIN`.

3. Use the frontend (osa-hr-ui) with `REACT_APP_API_URL=http://localhost:5000/api` or rely on the frontend proxy.

Notes
- This server stores users only in memory. Restarting the server clears all accounts.
- Change `JWT_SECRET` in env for any real usage.
