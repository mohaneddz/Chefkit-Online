![Chefkit Online cover](screenshots/cover.avif)

<h1 style="font-family: Arial, sans-serif; font-size: 36px; color: #F2A84A; border-bottom: 3px solid #F2A84A; padding-bottom: 8px;">
  ChefKit Online — Web App &amp; Backend Monorepo
</h1>

**Documentation:** [docs.mohaned.space/chefkit](https://docs.mohaned.space/chefkit)

ChefKit Online is the combined **web platform + Python backend** repository for the ChefKit ecosystem.
It includes the marketing site, a **live browser-based ChefKit Web App (`/app`)** synced with the mobile app's authentication &amp; recipes, and the **`backend/`** Python/Flask API service.

- 🌐 **Website:** https://chefkit-online.vercel.app
- ✨ **Try Live Web App:** https://chefkit-online.vercel.app/app
- ⚡ **Backend API:** https://chefkit-backend.vercel.app

---

## Screenshots

| Home | Recipes |
| :---: | :---: |
| ![Home](screenshots/01_home.png) | ![Recipes](screenshots/02_recipes.png) |

| Pricing | Help Center |
| :---: | :---: |
| ![Pricing](screenshots/03_pricing.png) | ![Help](screenshots/04_help.png) |

| Support | Contact |
| :---: | :---: |
| ![Support](screenshots/05_support.png) | ![Contact](screenshots/06_contact.png) |

---

## What's Inside

### Frontend (Root — Next.js)
- **Landing &amp; Info Pages:** Home, Recipes, Pricing, Help, Support, Contact, Waitlist.
- **Live Web App (`/app`):**
  - **Mobile Account Auth:** Sign in / sign up with the exact same ChefKit mobile account (proxied via `/api/chefkit/[...path]`).
  - **Pantry &amp; Ingredients Manager:** 94 trilingual (**EN / FR / AR**) ingredients with search, category filters, custom ingredients, and local persistence.
  - **AI Chef &amp; Recipe Matching:** Generate recipes by pantry + max time (`POST /api/cook`) or match existing recipes (`POST /api/recipes/result`).
  - **Discover &amp; Synced Favorites:** Live trending &amp; seasonal feeds, interactive recipe detail modal, and synced favorites.

### Backend (`backend/` — Python / Flask)
- Merged into this repository with full git commit history preserved from `chef-backend`.
- Flask API entrypoint (`backend/main.py`), utilities (`backend/utils.py`), cleaned recipe dataset (`backend/recipes_cleaned.csv`), and EDA/docs (`backend/docs/`).
- Deployed independently on Vercel at https://chefkit-backend.vercel.app.

---

## Tech Used

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## Repository Structure

```text
chef-kit-online/
├── src/                    # Next.js frontend & live /app web app
│   ├── app/                # App Router pages & /api/chefkit proxy
│   ├── components/         # Landing page + webapp modals/UI
│   ├── data/               # Trilingual ingredients catalog (EN/FR/AR)
│   └── lib/                # ChefKit API client
├── public/                 # Static assets & ingredient artwork
├── screenshots/            # Website screenshots & cover image
└── backend/                # Python/Flask backend service
    ├── main.py             # Flask app entrypoint
    ├── utils.py            # Helper utilities
    ├── requirements.txt    # Python dependencies
    ├── recipes_cleaned.csv # Cleaned recipe dataset
    └── docs/               # Backend docs & EDA reports
```

---

## Getting Started

### Frontend (Next.js)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or `http://localhost:3000/app` for the live web app).

### Backend (Python / Flask)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

The Flask server runs locally on `http://localhost:8080`.
