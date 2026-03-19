# Astralith Materials

Minimal Next.js + Tailwind launch site scaffold for Astralith Materials.

## Includes

- Next.js App Router
- Tailwind CSS
- Launch page
- Dedicated `/thesis` page
- Reusable components
- Centralized site config in `lib/site.ts`
- Ready to push to GitHub and import into Vercel

## File tree

```text
astralith-site/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ thesis/
│     └─ page.tsx
├─ components/
│  ├─ background-grid.tsx
│  ├─ pill.tsx
│  ├─ section-label.tsx
│  ├─ site-footer.tsx
│  └─ site-header.tsx
├─ lib/
│  └─ site.ts
├─ public/
├─ .gitignore
├─ next.config.mjs
├─ next-env.d.ts
├─ package.json
├─ postcss.config.js
├─ README.md
├─ tailwind.config.ts
└─ tsconfig.json
```

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Edit before deploying

Update these values in `lib/site.ts`:

- `url`
- `partnerEmail`
- `contactEmail`

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial Astralith launch site"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, click **Add New Project**.
3. Import the repo.
4. Let Vercel auto-detect **Next.js**.
5. Deploy.

No environment variables are required for this version.
