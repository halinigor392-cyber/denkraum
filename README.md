# DENKRAUM

A modern English-learning workspace for Russian-speaking learners, built with React, TypeScript, Vite and Supabase.

## Product areas

- **Dashboard** — learning overview and navigation.
- **Grammar** — CEFR A1–C2 topic catalogue, search, topic explanations and guided sentence-building prompts.
- **Vocabulary** — interactive flip cards, phonetic transcription, definitions, contextual examples, CEFR filters and locally saved favourites.
- **Practice** — mixed grammar and vocabulary quizzes with immediate feedback, explanations, score summary and retry.
- **Progress** — learning reflection area; account-backed analytics require the progress schema described below.

## Requirements

- Node.js 22+
- npm
- Supabase project for authentication and published grammar/programme content

## Local development

1. Install dependencies: `npm ci`
2. Create `.env.local` with the public Supabase project values:
   ```dotenv
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
3. Start the development server: `npm run dev`

Never put a Supabase service-role key or other secret in a `VITE_*` variable. The browser bundle is public.

## Quality checks

- `npm test` — unit tests for vocabulary filtering, quiz scoring and spaced-review scheduling.
- `npm run lint` — ESLint.
- `npm run build` — TypeScript project build and Vite production bundle.

## Data and persistence

Grammar and learning-programme content is loaded from Supabase. Vocabulary cards and favourite IDs in this release are a curated starter collection and are stored in the current browser using localStorage; they are not yet synced across devices. Quiz questions are bundled sample content and quiz results are not yet written to a user profile. The grammar writing prompt is a self-review exercise, not an AI grader.

Before launch, create and verify Supabase migrations, row-level security policies and ownership rules for user progress, saved vocabulary, attempts and subscriptions. Do not expose service-role credentials. Test policies with anonymous, authenticated and cross-user sessions.

## Deployment

The repository includes a GitHub Pages workflow. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as repository Actions secrets and confirm the configured Vite base path matches the Pages project URL.

## Commercial readiness checklist

- [ ] Replace sample vocabulary and quiz questions with reviewed, licensed curriculum content.
- [ ] Add persistent cross-device vocabulary, attempts, streaks and progress.
- [ ] Complete accessibility and mobile-device QA.
- [ ] Verify Supabase RLS, backup/restore, privacy policy and terms.
- [ ] Add billing only after choosing a provider, pricing and refund policy.
- [ ] Run production smoke tests and document operational ownership.

## Current scope

This repository is an educational product prototype with working interactive study flows. It should not be marketed as a fully synchronized LMS or as containing complete CEFR-certified curriculum until the outstanding items above are implemented and independently verified.
