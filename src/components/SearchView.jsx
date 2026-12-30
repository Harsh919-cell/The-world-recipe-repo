import { AlertCircle, ChevronLeft, Loader, SearchX } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";

const VALID_FILTER_TYPES = new Set(["s", "c", "a"]);

const getRequestUrl = (query, filterType) => {
  const trimmed = query?.trim();
  if (!trimmed) return null;

  const encoded = encodeURIComponent(trimmed);
  if (filterType === "c" || filterType === "a") {
    return `filter.php?${filterType}=${encoded}`;
  }

  return `search.php?s=${encoded}`;
};

const getHeading = (query, filterType) => {
  if (filterType === "c") return `${query} Recipes`;
  if (filterType === "a") return `${query} Cuisine`;
  return `Search Results for "${query}"`;
};

const SearchView = () => {
  const { query = "" } = useParams();
  const [searchParams] = useSearchParams();

  const rawType = searchParams.get("type");
  const filterType = VALID_FILTER_TYPES.has(rawType) ? rawType : "s";
  const trimmedQuery = query.trim();

  const requestUrl = getRequestUrl(trimmedQuery, filterType);
  const { data, loading, error } = useFetch(requestUrl);
  const meals = Array.isArray(data?.meals) ? data.meals : [];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="text-yellow-400 hover:text-yellow-300 inline-flex items-center mb-6 font-medium transition text-lg group"
      >
        <ChevronLeft
          className="w-6 h-6 mr-1 transition group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to Dashboard
      </Link>

      {trimmedQuery && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {getHeading(trimmedQuery, filterType)}
          </h1>
          {!loading && !error && meals.length > 0 && (
            <p className="text-gray-400 text-sm">
              {meals.length} {meals.length === 1 ? "recipe" : "recipes"} found
            </p>
          )}
        </div>
      )}

      {loading && (
        <div className="text-center p-12 text-gray-300" role="status">
          <Loader
            className="animate-spin inline-block mr-2 text-blue-400"
            aria-hidden="true"
          />
          Searching the database...
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <AlertCircle
            className="w-16 h-16 text-red-400 mb-4"
            aria-hidden="true"
          />
          <h2 className="text-2xl font-bold text-gray-100 mb-2">
            Failed to Load Recipes
          </h2>
          <p className="text-red-400 mb-6">Something went wrong: {error}</p>
          <Link
            to="/"
            className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-2.5 rounded-full font-bold transition"
          >
            Back to Dashboard
          </Link>
        </div>
      )}

      {!loading && !error && meals.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {meals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}

      {!loading && !error && meals.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <SearchX
            className="w-16 h-16 text-gray-500 mb-4"
            aria-hidden="true"
          />
          <h2 className="text-2xl font-bold text-gray-200 mb-2">
            No Recipes Found!
          </h2>
          <p className="text-gray-400">
            Try searching for another recipe or ingredient.
          </p>
        </div>
      )}
    </main>
  );
};

export default SearchView;
