# Full-Stack Calculator (local)

This is a simple full-stack calculator demo.

Structure
- `src/` - React frontend (Vite)
- `server/` - Express backend (history storage)

Quick local run

1. Start the backend

```bash
cd server
npm install
# optionally create .env with MONGODB_URI to persist history
node index.js
# or for dev with auto-restart:
# npm run dev
```

2. Start the frontend

```bash
cd ..
npm install
npm run dev
```

By default the frontend will POST to `http://localhost:4000/api`. To change it set `VITE_API_URL` before `npm run dev`.

Deployment notes
- Use MongoDB Atlas and set `MONGODB_URI` environment variable in the server environment.
- Deploy the frontend (Vite build) to static host (Netlify/Vercel) and the server to Render/Heroku/Railway.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
