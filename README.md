# WorldRecipe

A responsive React web application for discovering meals, cuisines, ingredients, and step-by-step cooking instructions powered by [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- **Browse by Category** — Explore meal categories from the home page.
- **Filter by Global Cuisine** — Jump to American, British, Canadian, Chinese, Indian, Italian, Mexican, Russian, and Thai dishes from any page.
- **URL-Driven Search & Filtering** — Search by meal name, category (`?type=c`), or cuisine (`?type=a`). Results survive refreshes, direct links, and browser Back/Forward navigation.
- **Full Recipe Details** — View ingredients with measurements, step-by-step instructions, tags, and external video/source links.
- **Resilient Data Fetching** — AbortController-based request cancellation prevents race conditions, with clear loading, empty, and error states.
- **Accessible & Responsive** — Semantic landmarks, labeled search inputs, keyboard focus styles, and mobile/tablet/desktop layouts.

## Tech Stack

- **React 19** + **Vite 8**
- **React Router DOM 7**
- **Tailwind CSS 4**
- **Lucide React** icons
- **ESLint 10** (flat config)

## Routes

| Route | View |
| --- | --- |
| `/` | Home page with meal categories |
| `/search/:query` | Search by meal name (`search.php?s=`) |
| `/search/:query?type=c` | Filter by category (`filter.php?c=`) |
| `/search/:query?type=a` | Filter by cuisine/area (`filter.php?a=`) |
| `/recipe/:id` | Full recipe details (`lookup.php?i=`) |

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start the Vite development server.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run ESLint across the project.
