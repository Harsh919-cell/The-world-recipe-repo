import RecipeSlider from "./RecipeSlider";
import TrendingSlider from "./TredingRecipe";
import CategorySection from "./CategorySelection";

const HomeView = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 overflow-x-hidden">
      <RecipeSlider title="Staff Curated Picks" fetchUrl="search.php?f=c" />

      <TrendingSlider
        title="Quick & Easy Meals"
        fetchUrl="filter.php?a=Canadian"
      />

      <CategorySection />
    </main>
  );
};

export default HomeView;
