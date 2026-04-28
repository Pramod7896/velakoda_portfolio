# VelaKoda Portfolio

A production-ready full-stack React application template with integrated Express server, featuring React Router 6 SPA mode, TypeScript, Vitest, Zod and modern tooling.

## Tech Stack

- **Package Manager**: PNPM
- **Frontend**: React 18 + React Router 6 (SPA) + TypeScript + Vite + TailwindCSS 3
- **Backend**: Express server integrated with Vite dev server
- **Testing**: Vitest
- **UI**: Radix UI + TailwindCSS 3 + Lucide React icons

## Getting Started

```bash
pnpm install
pnpm dev
```

The development server runs on http://localhost:8080

## Project Structure

```
client/                   # React SPA frontend
├── pages/                # Route components
├── components/ui/        # Pre-built UI component library
├── App.tsx               # App entry point with SPA routing
└── global.css            # TailwindCSS theming and global styles

server/                   # Express API backend
├── index.ts             # Main server setup
└── routes/               # API handlers

shared/                   # Types shared between client & server
└── api.ts                # Shared API interfaces

public/                   # Static assets
```

## Development Commands

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `pnpm dev`        | Start dev server (client + server) |
| `pnpm build`      | Production build                   |
| `pnpm start`      | Start production server            |
| `pnpm typecheck`  | TypeScript validation              |
| `pnpm test`       | Run Vitest tests                   |
| `pnpm format.fix` | Format code with Prettier          |

## API Endpoints

- `GET /api/ping` - Health check
- `GET /api/demo` - Demo endpoint

## Deployment

### Standard Build

```bash
pnpm build
pnpm start
```

### Netlify

Deploy to Netlify with the included configuration.

## Features

- Single-port development with Vite + Express integration
- TypeScript throughout (client, server, shared)
- Hot reload for rapid development
- Production-ready with multiple deployment options
- Pre-built UI component library (Radix UI)
- Type-safe API communication via shared interfaces
- Form validation with React Hook Form + Zod
