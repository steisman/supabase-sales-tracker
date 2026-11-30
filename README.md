# Sales Pipeline Tracker

Track opportunities and probability-weighted forecasts.

## Run locally

Run `python -m http.server 8000` in the repository root and open http://localhost:8000. No build step required.

## Publish

Enable GitHub Pages from the main branch root in Settings → Pages.

## Optional Supabase setup

Use a separate Supabase project for each app. Run schema.sql once in its SQL editor. Enable email/password authentication and set the site URL and allowed redirect URLs to your deployed address. Add the project URL and public anon/publishable key to config.js (never a service-role or secret key). Sign up, confirm email if required, then sign in. Row-level security restricts access to each user's own records. Local data is not automatically migrated to cloud storage. The app imports the Supabase JS client from a CDN only when configured. Do not store sensitive customer or medical information in this demo.

## Development

This is an AI-assisted starter project. Review and test before production use. MIT licensed.
