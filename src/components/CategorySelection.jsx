import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";

const FEATURED_CATEGORIES = [
  "Chicken",
  "Dessert",
  "Seafood",
  "Vegetarian",
  "Breakfast",
  "Pasta",
  "Goat",
  "Pork",
  "Lamb",
];

const CategorySelection = () => {
  return (
    <section className="mt-16 mb-10">
      <h2 className="text-3xl font-extrabold text-gray-100 mb-6 tracking-tight border-l-4 border-yellow-400 pl-4 flex items-center">
        <Utensils className="w-6 h-6 mr-3 text-blue-500" aria-hidden="true" />
        Quick Filter by Primary Ingredient
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {FEATURED_CATEGORIES.map((cat) => (
          <Link
            to={`/search/${encodeURIComponent(cat)}?type=c`}
            key={cat}
            className="bg-gray-800 p-5 rounded-xl shadow-xl shadow-black/50 transition duration-300 text-center font-semibold text-gray-100 border border-gray-700 hover:border-blue-500 hover:text-blue-400 transform hover:scale-[1.05] hover:bg-gray-700/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
          >
            {cat}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySelection;
