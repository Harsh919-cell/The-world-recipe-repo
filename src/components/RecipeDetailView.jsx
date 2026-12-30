import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ExternalLink,
  Loader,
  PlayCircle,
  SearchX,
  Utensils,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useFetch } from "./useFetch";

const FALLBACK_IMAGE = "https://placehold.co/400x400?text=Recipe";

const getSafeExternalUrl = (url) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
};

const getIngredients = (meal) => {
  const items = [];
  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (ingredient) {
      items.push({
        id: `${i}-${ingredient}`,
        ingredient,
        measure: measure || "",
      });
    }
  }
  return items;
};

const getInstructions = (text) => {
  if (!text) return [];
  return text
    .split(/\r?\n+/)
    .map((step) => step.trim())
    .filter(Boolean);
};

const RecipeDetailView = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  const trimmedId = id.trim();
  const requestUrl = trimmedId
    ? `lookup.php?i=${encodeURIComponent(trimmedId)}`
    : null;

  const { data, loading, error } = useFetch(requestUrl);
  const meal = data?.meals?.[0] || null;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center text-gray-300" role="status">
          <Loader
            className="animate-spin inline-block mr-2 text-blue-400"
            aria-hidden="true"
          />
          Preparing your recipe card...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          role="alert"
          className="flex flex-col items-center justify-center text-center"
        >
          <AlertCircle
            className="w-16 h-16 text-red-400 mb-4"
            aria-hidden="true"
          />
          <h1 className="text-2xl font-bold text-gray-100 mb-2">
            Failed to Load Recipe
          </h1>
          <p className="text-red-400 mb-6">Something went wrong: {error}</p>
          <Link
            to="/"
            className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-2.5 rounded-full font-bold transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  if (!meal) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center justify-center text-center">
          <SearchX
            className="w-16 h-16 text-gray-500 mb-4"
            aria-hidden="true"
          />
          <h1 className="text-2xl font-bold text-gray-100 mb-2">
            Recipe Not Found
          </h1>
          <p className="text-gray-400 mb-6">
            We couldn&apos;t find a recipe matching ID &ldquo;{trimmedId}
            &rdquo;.
          </p>
          <Link
            to="/"
            className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-2.5 rounded-full font-bold transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  const ingredients = getIngredients(meal);
  const instructions = getInstructions(meal.strInstructions);
  const youtubeUrl = getSafeExternalUrl(meal.strYoutube);
  const sourceUrl = getSafeExternalUrl(meal.strSource);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={handleBack}
        className="text-yellow-400 hover:text-yellow-300 inline-flex items-center mb-6 font-medium transition text-lg group cursor-pointer"
      >
        <ChevronLeft
          className="w-6 h-6 mr-1 transition group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to Dashboard
      </button>

      <article className="bg-gray-900 p-6 md:p-12 rounded-3xl shadow-2xl shadow-black/70 border border-gray-800">
        <div className="lg:flex lg:space-x-12">
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <h1 className="text-3xl sm:text-4xl font-black text-gray-100 mb-6 leading-tight">
              {meal.strMeal}
            </h1>

            <img
              src={meal.strMealThumb || FALLBACK_IMAGE}
              alt={meal.strMeal}
              className="w-full max-w-[400px] aspect-square rounded-xl shadow-2xl shadow-black/50 object-cover border-4 border-gray-800 ring-2 ring-blue-500/50 mx-auto lg:mx-0"
            />

            {(youtubeUrl || sourceUrl) && (
              <div className="flex flex-wrap gap-3 mt-6">
                {youtubeUrl && (
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-950 font-bold px-5 py-2.5 rounded-full transition text-sm"
                  >
                    <PlayCircle className="w-5 h-5" aria-hidden="true" />
                    Watch Tutorial
                  </a>
                )}
                {sourceUrl && (
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-100 font-semibold px-5 py-2.5 rounded-full transition text-sm"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Original Recipe
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:w-1/2 bg-gray-800 rounded-xl shadow-inner shadow-black/30 border border-gray-700 pb-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-6 flex items-center border-b border-gray-700 p-4">
              <Utensils
                className="w-7 h-7 mr-3 text-blue-500"
                aria-hidden="true"
              />
              Key Ingredients
            </h2>

            {ingredients.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 list-none px-4">
                {ingredients.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start text-gray-300 text-base"
                  >
                    <span
                      className="text-blue-400 font-extrabold text-lg mr-2 shrink-0"
                      aria-hidden="true"
                    >
                      {"›"}
                    </span>
                    <span>
                      {item.measure && (
                        <span className="font-semibold text-white mr-1">
                          {item.measure}
                        </span>
                      )}
                      {item.ingredient}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 px-4">No ingredients listed.</p>
            )}

            {(meal.strCategory || meal.strArea) && (
              <div className="mt-8 pt-4 px-4 border-t border-gray-700">
                <div className="flex flex-wrap gap-3">
                  {meal.strCategory && (
                    <Link
                      to={`/search/${encodeURIComponent(meal.strCategory)}?type=c`}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-full font-semibold text-sm shadow-md transition"
                    >
                      {meal.strCategory}
                    </Link>
                  )}

                  {meal.strArea && (
                    <Link
                      to={`/search/${encodeURIComponent(meal.strArea)}?type=a`}
                      className="bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded-full font-semibold text-sm shadow-md transition"
                    >
                      {meal.strArea}
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <section className="mt-14 pt-8 border-t border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 mb-8 flex items-center">
            <BookOpen
              className="w-7 h-7 mr-3 text-blue-500"
              aria-hidden="true"
            />
            Detailed Preparation Steps
          </h2>

          {instructions.length > 0 ? (
            <ol className="space-y-6 list-none text-gray-300">
              {instructions.map((step, index) => (
                <li
                  key={`${index}-${step.slice(0, 16)}`}
                  className="text-base sm:text-lg leading-relaxed bg-gray-800 p-5 rounded-xl border-l-4 border-blue-500 shadow-lg shadow-black/30 transition duration-300 hover:bg-gray-700/50"
                >
                  <span className="font-extrabold text-yellow-400 mr-3 text-xl">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-gray-400">No preparation steps provided.</p>
          )}
        </section>
      </article>
    </main>
  );
};

export default RecipeDetailView;
