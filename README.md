<h1 style="font-family: Arial, sans-serif; font-size: 36px; color: #F2A84A; border-bottom: 3px solid #F2A84A; padding-bottom: 8px;">
  ChefKit Online — Web App &amp; Backend Monorepo
</h1>

**Documentation:** [docs.mohaned.space/chefkit](https://docs.mohaned.space/chefkit)

ChefKit Online is the **website + Python backend** repository of ChefKit. Tell it what is in your kitchen, see what you can cook, and follow each step without touching the screen. English, French and Arabic.

- 🌐 **Website:** https://chefkit-online.vercel.app
- 👤 **Account page:** https://chefkit-online.vercel.app/app
- ⚡ **Backend API:** https://chefkit-backend.vercel.app

---

## Screenshots

| Home | Kitchen |
| :---: | :---: |
| ![Home](screenshots/home.png) | ![Kitchen](screenshots/kitchen.png) |

| Dishes | Dish |
| :---: | :---: |
| ![Dishes](screenshots/dishes.png) | ![Dish](screenshots/dish.png) |

| Cooking | Account |
| :---: | :---: |
| ![Cooking](screenshots/cook.png) | ![Account](screenshots/account.png) |

---

## What's Inside

### Frontend (root, Next.js)
- **Kitchen and dishes:** choose ingredients by tapping, typing or speaking; 42 dishes update live, with swaps for what is missing.
- **Cooking mode:** one step at a time, read aloud, with voice commands, timers and optional hand-wave control.
- **Cooking companion:** answers from the recipes. With a `GROQ_API_KEY` it also answers open questions through Groq.
- **Make it yours:** text size, high contrast, less movement, simple layout.
- **Account page (`/app`):** sign in with a ChefKit mobile account, pantry, recipe generation and synced favourites, proxied to the backend through `/api/chefkit`.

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
├── src/
│   ├── app/(site)/         # Website pages
│   ├── app/(webApp)/app/   # Account page, styled with Tailwind
│   ├── app/api/            # Companion (Groq) and backend proxy
│   ├── components/         # Screens and controls
│   ├── data/               # Ingredients and recipes in EN/FR/AR
│   └── lib/                # Matching, voice, saved data, interface text
├── public/                 # Dish and ingredient pictures
├── screenshots/
└── backend/                # Python/Flask service
```

---

## Getting Started

### Frontend (Next.js)

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Voice needs Microsoft Edge or Google Chrome.

Optional settings go in `.env.local`: `GROQ_API_KEY` (see `.env.example`) and `CHEFKIT_BACKEND_URL` to use another backend. Add them in the hosting settings for a deployed site.

### Backend (Python / Flask)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

The Flask server runs locally on `http://localhost:8080`.
