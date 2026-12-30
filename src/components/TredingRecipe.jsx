import SliderImport from "react-slick";
import { Link } from "react-router-dom";
import { Clock, Loader } from "lucide-react";

import { useFetch } from "./useFetch";

const Slider = SliderImport?.default || SliderImport;
const FALLBACK_IMAGE = "https://placehold.co/120x120?text=Recipe";

const TrendingSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);

  const meals = Array.isArray(data?.meals) ? data.meals : [];

  const settings = {
    dots: false,
    arrows: false,
    infinite: meals.length > 6,
    speed: 600,
    slidesToShow: Math.min(6, Math.max(1, meals.length)),
    slidesToScroll: 1,
    autoplay: meals.length > 6,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: Math.min(4, Math.max(1, meals.length)) },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: Math.min(2, Math.max(1, meals.length)) },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  if (loading) {
    return (
      <div className="text-center p-8 text-gray-300" role="status">
        <Loader className="animate-spin inline-block mr-2" aria-hidden="true" />
        Loading {title}...
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-center text-red-400 p-5">
        Failed to load {title}: {error}
      </p>
    );
  }

  if (!meals.length) {
    return (
      <p className="text-center text-gray-400 p-5">
        No recipes found for {title}.
      </p>
    );
  }

  return (
    <section className="mt-10 mx-auto">
      <h2 className="text-3xl font-extrabold text-gray-100 mb-6 tracking-tight border-l-4 border-yellow-400 pl-4 flex items-center">
        <Clock className="w-6 h-6 mr-3 text-blue-500" aria-hidden="true" />
        {title}
      </h2>

      <div className="w-full mx-auto">
        <Slider {...settings}>
          {meals.map((meal) => (
            <div key={meal.idMeal} className="px-3">
              <Link
                to={`/recipe/${encodeURIComponent(meal.idMeal)}`}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-xl"
              >
                <div className="relative bg-gray-900 rounded-xl shadow-xl overflow-hidden group transition duration-500 cursor-pointer border border-gray-800 hover:border-blue-500 mb-5">
                  <div className="flex justify-center items-center p-4">
                    <img
                      src={meal.strMealThumb || FALLBACK_IMAGE}
                      alt={meal.strMeal || "Recipe image"}
                      loading="lazy"
                      className="h-[120px] w-[120px] object-cover rounded-xl border border-yellow-400 transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-sm text-center text-white font-semibold px-2 pb-4 truncate">
                    {meal.strMeal}
                  </h3>
                </div>
              </Link>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TrendingSlider;
