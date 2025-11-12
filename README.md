# 🧑‍💻 Profiles App (Lab 1)

A simple React + Vite + Bootstrap application that displays and manages user profiles.

---

## 🚀 Features
- Built with **Vite + React**
- Styled using **React-Bootstrap**
- **Dynamic profiles** rendered via components and `.map()`
- **Like** button with state updates (`useState`)
- **Add new profiles** with validation (no duplicates, required name)
- **Automatic deployment** via **GitHub Actions → GitHub Pages**

---

## 🧰 Dev Environment
- Node.js 20  
- Dev Container image: `mcr.microsoft.com/devcontainers/javascript-node:20`
- `corepack enable` to use npm/yarn/pnpm reliably

---

## 🧩 Getting Started
```bash
npm install
npm run dev
# open http://localhost:5173

🏗️ Build
npm run build

🌐 Deploy (GitHub Pages via Actions)

Ensure base: '/profiles-app/' in vite.config.js

Push to main — the CI workflow builds & deploys automatically.

GitHub → Settings → Pages → Source = GitHub Actions

Live URL: https://anirudh1125.github.io/profileapp/

🧠 Concepts Used

React components & props

State management with useState

Conditional rendering and form validation

Bootstrap UI grid layout

🏁 Status

✅ Completed Parts 0 – 5 (Dev Container → Deployment → Interactivity)


Save → Close → Commit & Push:
```bash
git add README.md
git commit -m "Final: Added detailed README and polished submission"
git push

6.2 (Optional Enhancements for Extra Credit)

If you’d like to explore more before submitting:

🗑️ Delete profiles — add a “Remove” button to filter out a card.

📝 Edit names inline using a small text input.

🌙 Dark Mode toggle using Bootstrap theme variables.

💾 Persist state using localStorage (to keep profiles after refresh).