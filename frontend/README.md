This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Local database

The database is configured with the Supabase CLI in the repository root. Start Docker Desktop, then run these commands from `frontend`:

```bash
supabase --workdir .. start
supabase --workdir .. status
supabase --workdir .. db reset
```

Copy `.env.example` to `.env.local` and fill in the local URL and publishable key shown by `supabase --workdir .. status`. Do not put a service-role key in frontend environment variables. Schema migrations and fictional seed data belong in the root `supabase` directory.

## OP registration prototype

The registration page accepts PDFs with selectable text and extracts general OP fields with `@firecrawl/pdf-inspector`. Scanned PDFs are rejected; OCR is not enabled. Extracted values can be reviewed and corrected, and OP versions are kept only in the current page session. Neither the PDF nor OP data is persisted.

Run the focused extraction tests from this directory with `pnpm test`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
