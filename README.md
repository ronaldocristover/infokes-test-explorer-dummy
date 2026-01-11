# Infokes Monorepo Project

This is a **Bun-first Monorepo** powered by [Turborepo](https://turbo.build/repo).

## 1. Stack Overview

- **Monorepo Manager**: Turborepo
- **Package Manager**: Bun
- **Backend** (`apps/backend`):
  - Runtime: [Bun](https://bun.sh)
  - Framework: [ElysiaJS](https://elysiajs.com)
  - ORM: [Prisma](https://www.prisma.io) (MySQL)
  - Docs: Swagger/OpenAPI (at `/swagger`)
- **Frontend** (`apps/web`):
  - Framework: Vue 3 (Composition API)
  - Build Tool: Vite
  - Styling: Tailwind CSS
  - State: Pinia

## 2. Prerequisites

- **Bun** (v1.0+): `curl -fsSL https://bun.sh/install | bash`
- **MySQL Database**: Ensure you have a running MySQL instance.

## 3. Getting Started

### Installation
Install dependencies from the root:
```bash
bun install
```

### Database Setup
The backend requires a MySQL connection.
1. Go to `apps/backend`:
   ```bash
   cd apps/backend
   ```
2. Create `.env` from example:
   ```bash
   cp .env.example .env
   ```
3. Edit `.env` and set your `DATABASE_URL`.
4. Push schema and seed data:
   ```bash
   bunx prisma db push
   bun run prisma/seed.ts
   ```

## 4. How to Run (Turborepo)

From the **root** directory, you can control the entire monorepo.

### Development
Start both Frontend and Backend in parallel:
```bash
bun run dev
```
- **Fronend**: http://localhost:5173
- **Backend**: http://localhost:3000

### Build
Build all apps:
```bash
bun run build
```

### Check Types (Optional)
```bash
bun run check-types
```

## 5. How It Was Created

For documentation purposes, here is how this project was constructed:

### A. Monorepo Setup
Created using `create-turbo` customized for Bun:
```bash
npx create-turbo@latest monorepo --package-manager bun --skip-install
```
*Note: We cleaned up the default `apps/web` and `apps/docs` to start fresh.*

### B. Backend Creation
Initialized manually in `apps/backend`:
1. `bun init` to create package.json.
2. Installed dependencies: `elysia`, `@prisma/client`, `@elysiajs/cors`, `@elysiajs/swagger`.
3. Initialized Prisma: `bunx prisma init`.
4. Configured `prisma.config.ts` for Prisma 7 support.

### C. Frontend Creation
Initialized in `apps/web`:
1. Created via Vite: `bun create vite web --template vue-ts`.
2. Installed Tailwind CSS:
   ```bash
   bun add -d tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
3. Configured `tailwind.config.js` and `style.css`.
4. Installed Pinia: `bun add pinia`.

### D. Wiring with Turbo
The `turbo.json` file in the root matches the scripts in each `package.json`:
- `dev`: running in parallel.
- `build`: dependency-aware builds.
