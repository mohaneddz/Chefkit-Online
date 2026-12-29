<h1 style="font-family: Arial, sans-serif; font-size: 36px; color: #5BA5E8; border-bottom: 3px solid #5BA5E8; padding-bottom: 8px;">
  Chefkit Backend - API and Data Services
</h1>

Chefkit Backend powers the server-side services for the Chefkit ecosystem.
It is a Python backend focused on API, data processing, and service integrations.

---

## Stack

- Python 3.12, Flask
- Supabase (Postgres and Auth), Cloudinary (image uploads), Firebase Cloud Messaging (push)
- Deployed to Vercel as the `chefkit-backend` project, with `backend/` as its Root Directory

---

## Repository Structure

```text
app.py                 # Flask app and routes (the Vercel entrypoint)
services.py            # Database, auth and push notification logic
auth.py                # Access token checks
cooking.py             # Recipe matching for /api/cook
companion.py           # Cooking assistant for /api/companion
supabase_client.py     # Supabase clients
schema.sql             # Tables, run once in the Supabase SQL editor
vercel.json            # Daily notification cron
pushEnv.ps1            # Sends local variables to Vercel
docs/, recipes_cleaned.csv, plan.md   # Project write-up, not deployed
```

---

## Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

---

## Environment

Copy `.env.example` to `.env` and fill it in. Only the three `SUPABASE_` keys are required to start.
Push notifications need `FIREBASE_CREDENTIALS_JSON` (or a local `serviceAccountKey.json`), image uploads need the `CLOUDINARY_` keys, and the daily notification needs `CRON_SECRET`.
`GROQ_API_KEY` turns on the cooking assistant at `POST /api/companion`.

For production, run `vercel login`, then `.\pushEnv.ps1 -EnvFile <path> -ServiceAccountKey <path>`.

---

## Notes

- This backend serves both the ChefKit mobile app and `Chefkit-Online`.
- Review `plan.md` and `docs/` for architecture and feature context.
