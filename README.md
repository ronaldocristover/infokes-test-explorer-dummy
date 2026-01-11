# Infokes Monorepo Project

This is a **Bun-first Monorepo** powered by [Turborepo](https://turbo.build/repo).

## About Infokes

Infokes is a **file explorer application** built with modern web technologies. It provides a clean, intuitive interface for managing and navigating folder hierarchies, similar to traditional file explorers but optimized for the web.

![Infokes File Explorer](/@infokes-capture.png)


### Stack Overview
- Monorepo Manager: Turbo Repo
- Runtime: Bun
- Backend (apps/backend):
  - Framework: ElysiaJS
  - Database: PostgreSQL with Prisma ORM
  - Cache: Redis (ioredis)
  - Docs: Swagger/OpenAPI (at `/swagger`)
- Frontend (apps/web):
  - Framework: Vue 3
  - Build Tool: Vite
  - Styling: Tailwind CSS
  - State: Pinia

### Installation
Install dependencies from the root:
```bash
bun install
```

### Database Setup
The backend requires a PostgreSQL connection.
1. Go to `apps/backend`:
   ```bash
   cd apps/backend
   ```
2. Create `.env` from example:
   ```bash
   cp .env.example .env
   ```
3. Edit `.env` and set your environment variables:
   - `DATABASE_URL` - PostgreSQL connection string (required)
   - `DATABASE_READ_URL` - Read replica URL (optional)
   - `REDIS_URL` - Redis connection URL (optional, defaults to `redis://localhost:6379`)
4. Push schema and seed data:
   ```bash
   bunx prisma db push
   bun run seed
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

## How to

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
