
import {  HiOutlineFilter, HiOutlineSparkles } from 'react-icons/hi';
import CategoryCard from './CategoryCard';
import { useLoaderData } from 'react-router';

const CategoryPage = () => {

  const categories = useLoaderData()
  // Category data as provided
  const category = {
    "slug": "beauty",
    "name": "Beauty",
    "url": "https://dummyjson.com/products/category/beauty"
  };

  console.log(categories)

  return (
    <div className="min-h-screen bg-(--bg) transition-colors duration-300">
     

      {/* Category Header */}
      <header className="bg-(--bg) border-y border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-(--bg) rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <HiOutlineSparkles className="w-8 h-8 text-indigo-600 dark:text-violet-400" />
            </div>
            <h1 className="text-4xl font-extrabold text-(--text) uppercase tracking-tight">
              Explore <span className="text-(--text)/70">Categories</span>
            </h1>
          </div>
          <p className="text-lg text-(--text)/60 max-w-2xl">
            Explore our curated selection of premium {category.name.toLowerCase()} products, 
            designed to elevate your daily routine with high-quality ingredients and innovation.
          </p>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <p className="text-(--text) font-bold">
            Showing all products in <span className="font-bold text-gray-900 dark:text-white">"{category.name}"</span>
          </p>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-(--bg) border border-gray-200 dark:border-gray-700 text-(--text) rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm">
            <HiOutlineFilter className="w-5 h-5" />
            <span className="font-medium">Filter</span>
          </button>
        </div>

        {/* Product Grid - Reusing Grid Alignment Logic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {
            categories.length > 0 ? (
              categories.map(cat=><CategoryCard key={cat.slug} category={cat}/>)
            ) : (<p>Category not found</p>)
          }
          
        </div>
      </main>
    </div>
  );
};

export default CategoryPage;