# Bridging Point Network — React Project

Peace, diplomacy & psychology NGO / think-tank website.
Tagline: **Bridging Differences. Building Peace.**

## Tech
- React 18 + Vite 5
- No UI library, custom CSS with CSS variables
- Client-side hash routing (no react-router needed)
- Fully responsive, mobile-first, animated

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build for production
```bash
npm run build
npm run preview
```
`dist/` folder ko Netlify / Vercel / GitHub Pages par deploy karo.

## Deploy on GitHub Pages
```bash
git init
git add .
git commit -m "BPN React website v1"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bridging-point-network.git
git push -u origin main
```
Phir Settings > Pages > Deploy from branch > main > / (root) — ya `npm run build` karke `dist` ko deploy karo.

## Structure
```
src/
  App.jsx — routing + layout
  data.js — saara content (1 jagah se edit hota hai)
  index.css — design tokens + responsive + animations
  components/ — Header, Footer, HeroSlider, Reveal, etc.
  pages/ — Home, About, Research, Publications, Article, Events, Opportunities, Experts, Gallery, Contact, Subscribe
public/images/ — hero + domain images
```

## Content
Content draft hai. `src/data.js` mein jaa kar names / emails / texts badal sakte ho.
Forms abhi "Form endpoint not connected yet." dikhate hain jab tak real Formspree endpoint na mile.
