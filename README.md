# Login page with React

Small **React** single-page app: a login screen and a protected-style dashboard route, wired with **React Router**.

## Tech stack

- [React 19](https://react.dev/)  
- [React Router DOM 7](https://reactrouter.com/)  
- [Vite 7](https://vite.dev/)  
- [ESLint 9](https://eslint.org/) (React Hooks + Refresh plugins)

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

## Setup

```bash
npm install
```

## Run locally

**Development (hot reload):**

```bash
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

**Demo credentials** (see `src/components/Login.jsx`):

- Username: `admin`  
- Password: `1234`  

After login you are navigated to `/dashboard`; logout returns to `/`.

## Test / quality checks

```bash
npm run lint
```

**Production build smoke test:**

```bash
npm run build
npm run preview
```

## Notes

- Routes are defined in `src/App.jsx` (`/` → `Login`, `/dashboard` → `Dashboard`).  
- On case-sensitive filesystems (Linux/macOS), ensure the import path for the dashboard component matches the actual filename (e.g. `Dashboard.jsx` vs `dashboard`).
