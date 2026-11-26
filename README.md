# Monit's 5th Birthday Invitation (Next.js)

## Run locally
    npm install
    cp .env.example .env.local   # fill Supabase values
    npm run dev                  # http://localhost:3000
    npm run build                # production check

## Edit content
Everything lives in `config/party.ts` (date, times, venue, map link, footer, asset paths, taps needed).
Drop your files in `public/images` (monit-caricature.png, family-caricature.png) and `public/audio/birthday-song.mp3`.

## RSVP database (Supabase)
Run in the Supabase SQL editor:

    create table rsvps (id bigint generated always as identity primary key,
      name text not null, message text not null,
      response text not null check (response in ('YES','NO')),
      created_at timestamptz not null default now());
    alter table rsvps enable row level security; -- no public policies: only the server key writes/reads

Set `DATABASE_URL` and in Vercel > Project > Settings > Environment Variables.
View replies in Supabase > Table Editor.

## Deploy
Push to GitHub, import the repo in Vercel (framework auto-detected), add the two env vars, deploy.

## Timing
Party start/end are fixed instants with a +04:00 offset (Oman), so expiry and countdown ignore the visitor's timezone.
