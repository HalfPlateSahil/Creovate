# Creovate

Creovate is a creator operating system built for YouTube creators, Instagram creators, bloggers, podcasters, newsletter teams, and agencies. It combines free workflow tools with advanced AI tools in one interface.

## What’s included

- Landing page tailored to the creator-platform vision
- Unified dashboard for planning, repurposing, analytics, and AI workflows
- Supabase-ready auth flow using magic-link sign-in
- Encrypted bring-your-own-key storage for OpenAI, Anthropic, and Gemini
- Example AI route that uses the creator’s own saved provider key
- Supabase SQL schema for user profiles and provider-key sync

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Fill in your Supabase project values.
3. Generate a long random value for `API_KEY_ENCRYPTION_SECRET`.
4. Run the SQL in `supabase/schema.sql` inside your Supabase SQL editor.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

## Supabase notes

- Auth uses email magic links.
- Provider keys are encrypted on the server before storage.
- Advanced AI routes can fetch the saved key for the logged-in user.
- Free non-AI features do not require any provider key.

## Next buildout ideas

- Content calendar CRUD synced to Supabase
- Multi-channel publishing workflow state
- File uploads for transcripts and media notes
- Team workspaces and role-based permissions
- Creator analytics ingestion and reporting
