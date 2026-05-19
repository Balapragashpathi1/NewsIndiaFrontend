# LiveNews App 📰

A modern, responsive, and elegant news aggregator built with React. Catch up on the latest headlines from various categories smoothly, with both Light and Dark mode options.

## 🚀 Features

- **Categorized News Feed:** Quickly browse through World, Tech, Sports, Business, and more using a sleek navigation bar.
- **Search Functionality:** Find articles you care about fast.
- **Save for Later (Bookmarks):** Found an interesting piece? Add it to your bookmarks to read it later. A sleek toast notification confirms your action.
- **Dark & Light Mode:** The application features a persistent, beautiful dark/light theme that automatically saves your preference.
- **Elegant UI/UX:** Contains subtle CSS entrance animations, frosted glass effects (blur backdrops), smooth hover interactions, and polished typography suitable for a premium reading experience.
- **Image Fallbacks:** Automatically handles missing or broken article images seamlessly.

## 🛠️ Tech Stack

- **Framework:** React.js (Vite)
- **Routing:** React Router DOM
- **Styling:** Vanilla CSS (Advanced properties including `linear-gradient`, `backdrop-filter`, complex `box-shadow` layers, structural pseudo-classes `:has()`, and `@keyframes`)
- **API:** Fetch API / Custom News Integration

## 📥 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser (typically `http://localhost:5173`)

## ✨ Highlights for Developers

- Carefully scoped CSS ensures high performance without bloating the build.
- Leverages native `localStorage` for offline persistence of bookmarks and user theme preferences.
- Uses `window.dispatchEvent` for clever cross-component reactive updates (e.g. Live Bookmark Counter) without requiring complex global state libraries.

Enjoy reading! 📚
