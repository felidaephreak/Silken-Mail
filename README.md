This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- _app is the layout of the site and wraps all other pages
- Start working on the page with hompage us under /silken-mail-web/pages/index.tsx
- About page is under /silken-mail-web/pages/about.tsx
- Styleguide page is under /silken-mail-web/pages/styleguide.tsx

### Common shared components
These are under /src/components. We currently have
 - Buttons
    - CTA (Call to action which is just general button link navigation)
    - Button styles and variants
    - Button (other buttons that are non-link action buttons)

    ### Debug cheat sheet
    This is purely for debugging purposes only (remove once the final project is done)
    ---------------
    http://localhost:3000s

Install docker for Linux
- docker compose up -d


Edit tables after running
`npx drizzle-kit studio`

Sync the database. Run `npm run db:push` during local development
Use `npx drizzle-kit generate` followed by `npx drizzle-kit migrate` to track SQL migration files.