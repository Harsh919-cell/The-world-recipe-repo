import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import CuisineBar from "./components/Cuisine";
import HomeView from "./components/HomeView";
import RecipeDetailView from "./components/RecipeDetailView";
import SearchView from "./components/SearchView";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
        <Navbar />
        <CuisineBar />

        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/recipe/:id" element={<RecipeDetailView />} />
          <Route path="/search/:query" element={<SearchView />} />

          <Route
            path="*"
            element={
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
                <h1 className="text-4xl font-black text-white">
                  404 - Page Not Found
                </h1>
                <p className="text-gray-400 mt-3">
                  The page you are looking for does not exist.
                </p>
                <Link
                  to="/"
                  className="inline-block mt-6 bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold px-6 py-2.5 rounded-full transition"
                >
                  Back to Home
                </Link>
              </main>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
