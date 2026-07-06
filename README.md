# Buildanta Material Helper

A single-page Next.js app. You type a construction material, hit Submit, and
it calls OpenAI for 3 quick things a first-time homeowner should check before
buying it.

## How it works

- `pages/index.js` — the UI. Holds state for the input, loading, result, and
  error, and calls the API route.
- `pages/api/suggest.js` — the backend. This is the only place the OpenAI API
  key is used, so it never gets exposed to the browser.

## Run it locally

1. Install dependencies:
   ```
   npm install
   ```
2. Copy the env example and add your real key:
   ```
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and paste your OpenAI API key.
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open http://localhost:3000

## Deploy on Vercel

1. Push this project to a new GitHub repo (see below).
2. Go to vercel.com → New Project → import your GitHub repo.
3. In the Vercel project settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your key
4. Deploy. Vercel gives you a public URL — that's your Vercel URL for the form.

## Push to GitHub

```
git init
git add .
git commit -m "Buildanta material helper"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Make sure the repo is **public** before submitting.

## States handled

- **Empty input**: shows a friendly inline message, no API call made.
- **Loading**: button disables and shows "Checking...", plus a status line.
- **Success**: shows the 3 suggestions from OpenAI.
- **API failure**: shows a clear error message, page never crashes (errors
  are caught both client-side and server-side).
