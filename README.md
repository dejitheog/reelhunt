# 🎬 ReelHunt — Movie & TV Discovery App

A cinematic movie and TV show discovery app built with React + Vite + Tailwind CSS, powered by the TMDB API.

## Features

- 🎥 Browse trending, popular, and top-rated movies & TV shows
- 🔍 Live search with debounced input and instant results dropdown
- 🎭 Filter by genre and sort by popularity, rating, or release date
- ❤️ Save favourites (persisted to localStorage)
- 🎬 Full detail pages with cast, trailer links, and similar titles
- 📱 Fully responsive — mobile first
- ✨ Smooth animations with Framer Motion

## Tech Stack

- React 18 + Vite
- Tailwind CSS (custom cinema theme)
- Framer Motion (animations)
- React Router DOM v6
- Axios (API calls)
- TMDB API

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your API key
- Create a free account at [themoviedb.org](https://www.themoviedb.org)
- Go to Settings → API and request a Developer API key
- Create a `.env` file in the project root:

```
VITE_TMDB_API_KEY=your_api_key_here
```

### 3. Start the dev server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```

## Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Add your `VITE_TMDB_API_KEY` in the Environment Variables section
4. Deploy!

## Project Structure

```
src/
├── api/          # TMDB API functions
├── components/   # Reusable UI components
├── context/      # Favourites context + reducer
├── hooks/        # Custom hooks (useDebounce)
└── pages/        # Route-level page components
```

---

> This product uses the TMDB API but is not endorsed or certified by TMDB.
