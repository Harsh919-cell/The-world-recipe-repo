import SliderImport from "react-slick";
import { Clock, Loader } from "lucide-react";

import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";

const Slider = SliderImport?.default || SliderImport;

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);

  const meals = Array.isArray(data?.meals) ? data.meals : [];

  const settings = {
    dots: false,
    infinite: meals.length > 3,
    speed: 600,
    slidesToShow: Math.min(3, Math.max(1, meals.length)),
    slidesToScroll: 1,
    autoplay: meals.length > 3,
    autoplaySpeed: 2000,
    cssEase: "linear",
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(2, Math.max(1, meals.length)),
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  if (loading) {
    return (
      <div className="text-center p-8 text-gray-300" role="status">
        <Loader
          className="animate-spin inline-block mr-2 text-blue-400"
          aria-hidden="true"
        />
        Loading {title}...
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-center text-red-400 p-6">
        Failed to load {title}: {error}
      </p>
    );
  }

  if (!meals.length) {
    return (
      <p className="text-center text-gray-400 p-6">
        No recipes found for {title}.
      </p>
    );
  }

  return (
    <section className="mt-4 mx-auto">
      <h2 className="text-3xl font-extrabold text-gray-100 mb-6 tracking-tight border-l-4 border-yellow-400 pl-4 flex items-center">
        <Clock className="w-6 h-6 mr-3 text-blue-500" aria-hidden="true" />
        {title}
      </h2>

      <div className="w-[90%] mx-auto p-2">
        <Slider {...settings}>
          {meals.map((meal) => (
            <div key={meal.idMeal} className="px-3">
              <RecipeCard meal={meal} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default RecipeSlider;
