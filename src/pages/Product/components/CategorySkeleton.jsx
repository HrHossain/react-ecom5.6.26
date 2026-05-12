import React from 'react';

const CategorySkeleton = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Breadcrumb Skeleton */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2">
        <div className="h-4 w-12 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
        <div className="h-4 w-4 bg-gray-100 dark:bg-gray-800 rounded"></div>
        <div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
      </div>

      {/* Header Skeleton */}
      <header className="bg-gray-50 dark:bg-gray-950 border-y border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            {/* Icon Box Skeleton */}
            <div className="w-14 h-14 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"></div>
            {/* Title Skeleton */}
            <div className="h-10 w-64 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
          </div>
          {/* Description Skeleton */}
          <div className="space-y-2 max-w-2xl">
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
            <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          </div>
        </div>
      </header>

      {/* Product Grid Skeleton */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden p-4">
              {/* Image Area */}
              <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-xl mb-4 animate-pulse"></div>
              {/* Content Area */}
              <div className="space-y-3">
                <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
                <div className="h-6 w-1/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
                <div className="h-10 w-full bg-gray-100 dark:bg-gray-700 rounded-xl animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CategorySkeleton;