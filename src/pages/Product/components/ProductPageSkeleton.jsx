
const ProductPageSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. Sidebar Skeleton */}
        <aside className="w-full lg:w-64 space-y-6">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-md w-1/2 animate-pulse mb-4"></div> {/* Category Title */}
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-5 w-5 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-1/3 animate-pulse mb-4"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg w-full animate-pulse"></div>
          </div>
        </aside>

        {/* 2. Main Product Grid Skeleton */}
        <div className="flex-1">
          {/* Top Bar Skeleton */}
          <div className="flex justify-between items-center mb-8">
            <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-32 animate-pulse"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg w-40 animate-pulse"></div>
          </div>

          {/* Grid of Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="border border-gray-100 dark:border-gray-800 rounded-2xl p-4 space-y-4">
                {/* Image area */}
                <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"></div>
                {/* Title & Info */}
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2 animate-pulse"></div>
                </div>
                {/* Price & Button */}
                <div className="flex justify-between items-center pt-2">
                  <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-16 animate-pulse"></div>
                  <div className="h-8 w-8 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Pagination Skeleton */}
          <div className="mt-12 flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 w-10 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPageSkeleton;