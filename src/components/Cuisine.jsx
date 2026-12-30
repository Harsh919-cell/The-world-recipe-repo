import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const FEATURED_AREAS = [
  "British",
  "Canadian",
  "Chinese",
  "Italian",
  "Mexican",
  "Russian",
  "Thai",
];

const Cuisine = () => {
  return (
    <nav
      aria-label="Global cuisines"
      className="bg-gray-900/80 border-b border-gray-800 shadow-inner shadow-black/20"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4 py-3 items-center">
          <div className="flex items-center text-lg font-bold text-yellow-400 pr-3 whitespace-nowrap">
            <Globe className="w-5 h-5 mr-2" aria-hidden="true" />
            Global Cuisines:
          </div>
          {FEATURED_AREAS.map((area) => (
            <Link
              to={`/search/${encodeURIComponent(area)}?type=a`}
              key={area}
              className="cursor-pointer text-gray-200 text-sm whitespace-nowrap font-medium hover:text-white transition duration-200 py-1.5 px-4 rounded-full bg-gray-800 border border-gray-700 hover:bg-blue-600 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-800/50 transform hover:scale-[1.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              {area}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Cuisine;
