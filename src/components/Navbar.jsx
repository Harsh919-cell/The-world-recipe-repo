import { useState } from "react";
import { Menu, Search, X, Zap } from "lucide-react";
import {
  Link,
  useMatch,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const searchMatch = useMatch("/search/:query");
  const [searchParams] = useSearchParams();

  const filterType = searchParams.get("type");
  const urlQuery =
    searchMatch?.params?.query && (!filterType || filterType === "s")
      ? searchMatch.params.query
      : "";

  const [input, setInput] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [menuOpen, setMenuOpen] = useState(false);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setInput(urlQuery);
  }

  const searchHandler = (e) => {
    e.preventDefault();

    const query = input.trim();
    if (!query) return;

    navigate(`/search/${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-blue-900/50">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center text-2xl font-black text-white hover:text-blue-400 transition duration-300 tracking-widest focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-md"
          >
            <Zap
              className="w-7 h-7 mr-2 text-yellow-400 fill-yellow-400/20"
              aria-hidden="true"
            />
            <span className="text-blue-400">Pro</span>Chef
          </Link>

          {/* Desktop Search */}
          <form
            role="search"
            onSubmit={searchHandler}
            className="flex-1 max-w-lg mx-4 hidden sm:flex"
          >
            <input
              type="search"
              aria-label="Search recipes"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search dishes, ingredients, or cuisine..."
              className="w-full px-5 py-2 border border-gray-700 bg-gray-900 text-gray-50 rounded-l-full focus:outline-none focus:ring-4 focus:ring-blue-600/50 transition placeholder-gray-500 shadow-inner shadow-black/50"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-linear-to-r from-blue-600 to-cyan-500 text-white p-2.5 rounded-r-full hover:from-blue-700 hover:to-cyan-600 transition duration-300 shadow-lg shadow-blue-800/50 hover:shadow-xl hover:shadow-blue-800/90 cursor-pointer"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="sm:hidden text-white p-1.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            aria-label={menuOpen ? "Close search menu" : "Open search menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-search-menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Search Form */}
        {menuOpen && (
          <div id="mobile-search-menu" className="sm:hidden pb-4">
            <form role="search" onSubmit={searchHandler} className="flex">
              <input
                type="search"
                aria-label="Search recipes"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search dishes, ingredients, or cuisine..."
                className="w-full px-4 py-2 border border-gray-700 bg-gray-900 text-gray-50 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition placeholder-gray-500"
              />
              <button
                type="submit"
                aria-label="Search"
                className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-r-full hover:from-blue-700 hover:to-cyan-600 transition cursor-pointer"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            </form>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
