# TalkProof

TalkProof turns a conversation or a manually submitted statement into an evidence-linked fact-check. It is an evidence-assistance tool, not an authority: weak or conflicting sources should result in uncertainty, and every citation shown comes from a live search response.

## What works

- Next.js App Router application with a responsive dashboard, Quick Verify, session history, and settings views.
- Supabase Auth and PostgreSQL persistence with per-user row-level security.
- Server-side Gemini claim parsing and evidence assessment.
- Tavily web search for source titles, excerpts, URLs, and publication dates.
- Speechmatics short-lived browser tokens for live transcription, plus server-mediated batch audio transcription.
- No mock verification output. Missing API configuration returns a clear error.

## Local setup

1. Install Node.js 20.9+ and run `npm install`.
2. Copy `.env.example` to `.env.local` and add a Supabase project URL and anon key, a Gemini API key, and a Tavily API key. Add a Speechmatics API key to enable audio features.
3. In the Supabase SQL editor, run [`supabase/schema.sql`](./supabase/schema.sql).
4. In Supabase Auth settings, set the site URL to `http://localhost:3000` and allow `http://localhost:3000/auth/callback`.
5. Run `npm run dev`, then visit `http://localhost:3000`.

The Supabase anon key is intended for browser use; keep Gemini, Tavily, and Speechmatics keys server-side. This app does not require the Supabase service-role key.

## Integrations

- **Gemini**: server calls use the configured `GEMINI_MODEL` (defaults to `gemini-2.5-flash`) with JSON output.
- **Tavily**: actual search snippets are passed to Gemini as untrusted evidence. Claims are not checked against the model's background knowledge alone.
- **Speechmatics**: real-time browser sessions use a 60-second temporary token minted by the backend. Audio upload uses Speechmatics batch jobs; upload bytes are forwarded and not stored by TalkProof.
- **Supabase**: email/password auth and RLS-protected sessions, transcript text, claims, evidence, and verification records.

## Commands

```powershell
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```

## Privacy and limitations

TalkProof only asks for microphone access after the user starts a session. A session must be explicitly started; transcripts and verification data are persisted in the configured Supabase project. Uploaded audio is forwarded to Speechmatics and is not retained by this application. Speechmatics and other provider retention is governed by their own terms and configuration. Configure provider regions and retention settings to meet your organization's requirements.

Search result excerpts are candidate evidence, not proof by themselves. AI confidence is a qualitative assessment, not a calibrated probability. Source access can be incomplete, dates may be provider estimates, and the app should be reviewed by a person for high-impact decisions.

## Design reference

The supplied `TalkProof_Round_2_Solution_Design.pdf` describes the original product rationale and evidence-first decision policy.
