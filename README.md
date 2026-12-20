# CareerPilot AI

A premium career-workspace web app starter built with Next.js, TypeScript, Supabase and an optional OpenAI-compatible API integration.

## What is included

- Responsive premium dashboard and landing workspace
- Resume Studio entry point
- ATS review, cover letter, interview prep and career-plan AI workflows
- Sample job discovery UI with search and save interactions
- Server-side AI route (API key is never exposed to the browser)
- Supabase starter schema with row-level security for profiles, resumes and applications
- Vercel-ready Next.js project

## Requirements

- Node.js 20.9 or newer (Node 22 LTS recommended)
- npm
- A Supabase project (for persistent authentication/data)
- An AI provider API key (for live AI generation)

## Run locally on macOS

1. Extract the ZIP.
2. Open the `careerpilot-ai` folder in VS Code.
3. In VS Code choose **Terminal → New Terminal**.
4. Run:

```bash
npm install
cp .env.example .env.local
npm run dev
```

5. Open http://localhost:3000

The dashboard UI can be previewed without credentials. AI generation will show a configuration message until `OPENAI_API_KEY` is added.

## Enable AI

Add your key to `.env.local`:

```env
OPENAI_API_KEY=your_secret_key
OPENAI_MODEL=gpt-4o-mini
```

Restart the dev server after changing environment variables. Never commit `.env.local` or expose secret keys in client-side code.

## Enable Supabase

1. Create a project at https://supabase.com.
2. Open **Project Settings → API** and copy the Project URL and anon/public key.
3. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

4. Open **SQL Editor** in Supabase.
5. Paste and run `supabase/schema.sql`.
6. In **Authentication → URL Configuration**, set Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` to Redirect URLs.
7. Restart `npm run dev`. Open `/signup`, create a test account, confirm your email if email confirmation is enabled, then sign in.

Signup, sign-in, password reset, email confirmation callback, and middleware-based session protection are included. When Supabase environment variables are present, unauthenticated visitors are redirected to /login. Without credentials, the dashboard remains available as a local preview. The profile/resume/application tables are included, but persisted resume editing and full CRUD workflows still need implementation.

## Deploy to Vercel

1. Push the extracted project to a private GitHub repository.
2. Import that repository at https://vercel.com.
3. Set the environment variables from `.env.local` in Vercel Project Settings → Environment Variables.
4. Deploy.
5. Test the production URL, AI route, and database policies.

## Important launch checklist

This ZIP is a working starter/MVP foundation, not a finished, audited commercial platform. Before accepting customers or handling sensitive CV data:

- Implement Supabase sign-up, sign-in, password reset, and server-side session protection.
- Connect resume upload, storage, parsing, editing, and PDF export.
- Replace illustrative job listings with a licensed/verified job data source.
- Add rate limiting, abuse protection, AI usage quotas, logging, and error monitoring.
- Add privacy policy, terms, consent, data deletion/export, and retention controls.
- Implement and test payment webhooks before enabling subscriptions.
- Perform security, accessibility, mobile, and load testing.

AI assessments are estimates and must not be represented as employer ATS scores or job/placement guarantees.


## Authentication notes

- Sign-up requires a valid email and a password of at least 8 characters.
- Supabase may require email confirmation depending on your project's Auth settings.
- For production, add your deployed domain and `/auth/callback` to Supabase Auth URL Configuration.
- The middleware checks the authenticated user with Supabase and redirects signed-out visitors to `/login`.
- Do not put a Supabase service-role key in browser code or commit secrets.
