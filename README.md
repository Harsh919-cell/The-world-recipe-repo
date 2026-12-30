# ProChef — World Recipe App

A responsive React web application for discovering meals, global cuisines, ingredients, and step-by-step cooking instructions powered by [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- **Staff Curated Picks & Quick Meals Sliders** — Browse curated carousels on the home page powered by `react-slick`.
- **Quick Filter by Primary Ingredient** — Jump directly to Chicken, Dessert, Seafood, Vegetarian, Breakfast, Pasta, Goat, Pork, or Lamb recipes.
- **Filter by Global Cuisine** — Filter by American, British, Canadian, Chinese, Indian, Italian, Mexican, Russian, or Thai dishes from any page.
- **URL-Driven Search & Filtering** — Search by meal name, category (`?type=c`), or cuisine (`?type=a`). Results survive refreshes, direct links, and browser Back/Forward navigation.
- **Full Recipe Details** — View recipe photo, key ingredients with measures, category & cuisine badges, step-by-step instructions, and tutorial/source links.
- **Resilient Data Fetching** — AbortController-based request cancellation prevents race conditions, with clear loading, empty, not-found, and error states.

## Tech Stack

- **React 19** + **Vite 8**
- **React Router DOM 7**
- **Tailwind CSS 4**
- **react-slick** / **slick-carousel**
- **Lucide React** icons
- **ESLint 10** (flat config)

## Routes

| Route | View |
| --- | --- |
| `/` | Home page with recipe sliders and primary ingredient filters |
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
