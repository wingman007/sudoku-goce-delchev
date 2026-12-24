# Sudoku — Goce Delchev

A polished, browser-based Sudoku game built for high school students at **"Yane Sandanski" High School of Natural Sciences and Mathematics** in Goce Delchev, Bulgaria. Play three difficulty levels, enjoy smooth keyboard navigation, and celebrate every win with a confetti shower.

> Screenshot coming soon

---

## Features

- **Dark / Light mode** — one-click theme toggle, persisted for the session
- **3 difficulty levels** — Easy, Medium, and Hard
- **Timer and best times** — each game is timed; the fastest win per difficulty is saved in the browser
- **Confetti win animation** — a burst of confetti when the board is solved correctly
- **Keyboard navigation** — move between cells with Arrow keys; enter digits with 1–9; clear a cell with Backspace
- **Smart highlighting** — the active cell's row, column, and 3×3 box are highlighted to guide focus
- **No external CSS library** — all styling via CSS Custom Properties for easy theming

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Bundler | Vite 8 |
| UI | React 19 |
| Unit testing | Vitest + @testing-library/react |
| Styling | CSS Custom Properties (vanilla CSS) |
| Font | Google Fonts — Poppins |

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/sudokuGoceDelchev.git
cd sudokuGoceDelchev

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Development

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server with hot-module replacement |
| `npm test` | Run the Vitest test suite in watch mode |
| `npm run build` | Compile and bundle for production (output → `dist/`) |
| `npm run preview` | Serve the production build locally for final checks |

---

## Deployment

### Vercel (Recommended)

The fastest path to a live URL with zero configuration.

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel auto-detects Vite. Confirm the settings if prompted:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. Your site is live in ~30 seconds on a free tier.

Every subsequent push to `main` triggers an automatic redeploy.

---

### Netlify

1. Push your code to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → import from Git.
3. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**. Free tier included.

---

### GitHub Pages

1. Install the `gh-pages` helper:

   ```bash
   npm install --save-dev gh-pages
   ```

2. Add a `deploy` script to `package.json`:

   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

3. If deploying to a subdirectory (e.g. `https://<user>.github.io/sudokuGoceDelchev/`), set the `base` option in `vite.config.js`:

   ```js
   export default defineConfig({
     base: '/sudokuGoceDelchev/',
     // ...
   });
   ```

4. Build and deploy:

   ```bash
   npm run build
   npm run deploy
   ```

---

## Project Structure

```
sudokuGoceDelchev/
├── public/                 # Static assets served as-is
├── src/
│   ├── assets/             # Images and static imports
│   ├── components/
│   │   ├── Cell.jsx        # Individual Sudoku cell
│   │   ├── GameBoard.jsx   # 9x9 grid container
│   │   ├── GameHeader.jsx  # Difficulty selector + theme toggle
│   │   ├── NumberPad.jsx   # On-screen number buttons (mobile)
│   │   ├── StartScreen.jsx # Welcome / difficulty picker screen
│   │   └── WinModal.jsx    # Win modal with confetti trigger
│   ├── utils/
│   │   └── sudoku.js       # Puzzle generation & validation logic
│   ├── App.jsx             # Root component + game state
│   ├── index.css           # Global styles & CSS custom properties
│   └── main.jsx            # React entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## License

[MIT](LICENSE)
