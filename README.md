# SocialHub Frontend

React (Vite) frontend for the SocialHub app. Uses React Router v7 (data router), Redux Toolkit, and Tailwind.

## Tech Stack

- React 19 + TypeScript
- Vite
- React Router v7 (data router)
- Redux Toolkit
- Axios
- Tailwind CSS
- Zod + react-hook-form
- Icons: `lucide-react`

## Requirements

- Node.js 18+ (recommended)
- Backend API running (or a valid API URL)

## Setup

```bash
npm install
```

Create a `.env` file in `frontend/`:

```bash
VITE_API_URL=http://localhost:5000/api
```

## Run

```bash
# dev server (Vite)
npm run dev

# build (typecheck + bundle)
npm run build

# preview production build
npm run preview
```

## Routes

Configured in `src/routes/` (React Router v7 data router):

- Public:
  - `/login`
  - `/register`
- Protected:
  - `/`
  - `/profile/:userId`
  - `/notifications`

Auth guarding is handled via route `loader` redirects in `src/routes/privateRoutes.tsx`.

## Project Structure (high level)

- `src/routes/` - router config (public/private, error boundary)
- `src/features/` - feature-based slices/pages/components
- `src/components/app/` - app shell/layout components
- `src/components/ui/` - reusable UI primitives
- `src/lib/` - helpers (api client, error utilities, validators, etc.)
- `src/store/` - Redux store setup

## API Configuration

All API calls use `VITE_API_URL` (see `src/lib/api.ts`).

## Demo Video

https://drive.google.com/file/d/1AW66PMPUYgKKK_ETGtuV6IimWsr6bxrz/view?usp=sharing
