# Harsh More — Portfolio

A high-performance, dark-mode personal portfolio built with **React (Vite)**, **Tailwind CSS**, and **Framer Motion**. Deploys as a 100% static site to **GitHub Pages**.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run dev server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🏗️ Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Fixed glassmorphic nav with scroll detection
│   │   ├── Hero.jsx          # Full-screen hero with typewriter effect
│   │   ├── About.jsx         # Bio, stats, animated numbers, interests
│   │   ├── Stack.jsx         # Categorized tech skills with progress bars
│   │   ├── Projects.jsx      # Project cards with glow effects
│   │   ├── Contact.jsx       # Social links + footer
│   │   ├── FloatingDock.jsx  # Scroll-triggered floating nav dock
│   │   └── CustomCursor.jsx  # Smooth custom cursor (desktop only)
│   ├── animations.js         # Shared Framer Motion variants
│   ├── App.jsx               # Root component
│   ├── main.jsx              # React entry
│   └── index.css             # Tailwind + custom CSS
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🌐 Deploy to GitHub Pages

### Step 1 — Set your repo name in vite.config.js

```js
// vite.config.js
export default defineConfig({
  base: '/YOUR-REPO-NAME/',  // ← replace with your actual GitHub repo name
  // ...
})
```

### Step 2 — Configure package.json homepage (optional but recommended)

```json
{
  "homepage": "https://harshmore7.github.io/YOUR-REPO-NAME"
}
```

### Step 3 — Push to GitHub, then deploy

```bash
npm run build
npm run deploy
```

This runs `gh-pages -d dist`, which pushes the built site to the `gh-pages` branch.

### Step 4 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Set source to **`gh-pages` branch**
3. Your site will be live at `https://harshmore7.github.io/YOUR-REPO-NAME/`

---

## ✏️ Customization Guide

### Update LeetCode problem count
In `src/components/About.jsx`:
```jsx
const stats = [
  { ..., value: 180, ... },  // ← change 180 to your actual count
  ...
]
```

### Add a new project
In `src/components/Projects.jsx`, add to the `projects` array:
```js
{
  id:     4,
  emoji:  '🚀',
  title:  'Your Project Name',
  tagline: 'One-line pitch',
  description: 'Detailed description...',
  highlights: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
  tech:   ['React', 'Node.js'],
  github: 'https://github.com/harshmore7/your-repo',
  live:   'https://your-live-url.com',  // or null
  accent: 'em',   // 'em' = green, 'eb' = blue
  featured: true,
},
```

### Change accent colors
In `tailwind.config.js`, update the color values under `colors`:
- `em` / `em-dim` / `em-glow` → neon emerald (primary)
- `eb` / `eb-dim` / `eb-glow` → electric blue (secondary)

---

## 🎨 Design System

| Token        | Value              | Usage                     |
|--------------|--------------------|---------------------------|
| `void`       | `#080c10`          | Page background           |
| `abyss`      | `#0d1117`          | Deep surfaces             |
| `surface`    | `#161b22`          | Card backgrounds          |
| `em`         | `#00ff88`          | Neon emerald accent       |
| `eb`         | `#38bdf8`          | Electric blue accent      |
| Syne         | Display font       | Headlines, nav            |
| DM Sans      | Body font          | Body text                 |
| JetBrains Mono | Monospace font   | Labels, code, tags        |

---

## 📦 Tech Stack

- **React 18** with Vite 5
- **Tailwind CSS 3** — utility-first styling
- **Framer Motion 11** — all animations
- **Lucide React** — icon set
- **gh-pages** — GitHub Pages deployment

---

## 📄 License

MIT — use, fork, adapt freely.
