
import { HiOutlineChevronRight, HiOutlineFilter, HiOutlineSparkles } from 'react-icons/hi';

const CategoryPage = () => {
  // Category data as provided
  const category = {
    "slug": "beauty",
    "name": "Beauty",
    "url": "https://dummyjson.com/products/category/beauty"
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Breadcrumb Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 text-sm">
        <a href="/" className="text-gray-500 hover:text-indigo-600 dark:hover:text-violet-400">Home</a>
        <HiOutlineChevronRight className="text-gray-400 w-4 h-4" />
        <span className="text-indigo-600 dark:text-violet-400 font-medium">{category.name}</span>
      </nav>

      {/* Category Header */}
      <header className="bg-gray-50 dark:bg-gray-950 border-y border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <HiOutlineSparkles className="w-8 h-8 text-indigo-600 dark:text-violet-400" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
              {category.name} <span className="text-indigo-600 dark:text-violet-400">Collection</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Explore our curated selection of premium {category.name.toLowerCase()} products, 
            designed to elevate your daily routine with high-quality ingredients and innovation.
          </p>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <p className="text-gray-600 dark:text-gray-400">
            Showing all products in <span className="font-bold text-gray-900 dark:text-white">"{category.name}"</span>
          </p>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm">
            <HiOutlineFilter className="w-5 h-5" />
            <span className="font-medium">Filter & Refine</span>
          </button>
        </div>

        {/* Product Grid - Reusing Grid Alignment Logic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="aspect-square bg-gray-100 dark:bg-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-500 italic">
                  <img src='https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp' alt='category-image'/>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition">
                  {category.name} Item {item}
                </h3>
                <p className="text-xl font-black text-gray-900 dark:text-white mt-2">$49.99</p>
                <button className="w-full mt-4 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold hover:opacity-90 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CategoryPage;