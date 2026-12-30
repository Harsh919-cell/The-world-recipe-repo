import { Link } from "react-router-dom";

const FALLBACK_IMAGE = "https://placehold.co/300x300?text=Recipe";

const RecipeCard = ({ meal }) => {
  if (!meal) return null;

  return (
    <Link
      to={`/recipe/${encodeURIComponent(meal.idMeal)}`}
      className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-xl"
      aria-label={`View ${meal.strMeal} recipe`}
    >
      <div className="relative bg-gray-900 rounded-xl shadow-xl shadow-black/50 overflow-hidden transform transition-all duration-500 cursor-pointer border border-gray-800 hover:border-blue-500 hover:shadow-blue-600/50 h-full">
        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-500/80 transition duration-500 pointer-events-none z-10" />

        <div className="flex justify-center items-center p-4 overflow-hidden">
          <img
            src={meal.strMealThumb || FALLBACK_IMAGE}
            alt={meal.strMeal || "Recipe image"}
            loading="lazy"
            className="h-60 w-full object-cover rounded-xl border border-yellow-400 transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-3 text-center">
          <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-blue-400 transition duration-300 line-clamp-2">
            {meal.strMeal}
          </h3>

          {meal.strArea && (
            <p className="text-sm text-gray-400">{meal.strArea} Cuisine</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
