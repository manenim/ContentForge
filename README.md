# ContentForge CMS

Monorepo for a Sanity Studio and a Next.js marketing site. The frontend is now structured for Vercel deployment, with centralized env handling, safer preview mode, stronger metadata, and a fallback homepage when Sanity content is not available yet.

## Workspaces

- `apps/web`: Next.js frontend
- `apps/studio`: Sanity Studio

## Environment Setup

Web app:

```bash
cp apps/web/.env.example apps/web/.env.local
```

Studio:

```bash
cp apps/studio/.env.example apps/studio/.env.local
```

Notes:

- `apps/studio/env.ts` will also reuse `apps/web/.env.local` locally, so you can keep shared Sanity values in one place during development.
- `SANITY_API_TOKEN` is only needed for draft preview in the web app.
- `SANITY_STUDIO_SEED_TOKEN` is only needed when running the seed script.

## Local Development

```bash
npm install
npm run dev:web
npm run dev:studio
```

Useful commands:

```bash
npm run build
npm run build:studio
npm run build:all
npm run lint
npm run seed --workspace=apps/studio
```

## Vercel Deployment

Recommended setup:

1. Create a Vercel project for `apps/web`.
2. Set the project root directory to `apps/web`, or keep the repo root and use the root `build` script.
3. Add the variables from `apps/web/.env.example` in Vercel.
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
5. Set `NEXT_PUBLIC_SANITY_STUDIO_URL` to the deployed Studio URL if you want the “Open Studio” action in the header.

The frontend includes a fallback homepage, so builds can still succeed if the Sanity dataset is empty or temporarily misconfigured. As soon as live content is available, the CMS-driven content takes over automatically.
