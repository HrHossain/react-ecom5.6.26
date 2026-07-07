import { useState } from 'react'
import SortDropdown from './components/SortDropdown'
import FilterSidebarContent from './components/FilterSidebarContent';
import ProductCard from './components/ProductCard';
import { useLoaderData, useNavigate, useSearchParams } from 'react-router';
import Pagination from './components/Pagination';
import Search from './components/Search';

const ProductPage = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { products, total } = useLoaderData()
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const updateFilter = (updates) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const pathname = params.get("q") ? "/products/search" : "/products";

    navigate({ pathname, search: params.toString() });
  };

  const handleSortChange = (sortBy, order) => {
    updateFilter({ sortBy, order });
  };

  return (
    <div className="min-h-screen bg-(--bg) transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <Search onSearch={updateFilter} />

        {/* Mobile / Tablet Toolbar */}
        <div className="flex lg:hidden items-center justify-between gap-3 mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-(--bg) border border-(--text) text-(--text) rounded-lg text-sm shrink-0"
          >
            <span>Filters</span>
          </button>

          <p className="text-sm text-(--text) truncate">
            {total} items
          </p>

          <div className="shrink-0">
            <SortDropdown onSortChange={handleSortChange} />
          </div>
        </div>

        <div className="flex gap-6 lg:gap-8 relative">

          {/* Backdrop overlay for mobile sidebar */}
          {isSidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
          )}

          {/* Sidebar */}
          <aside
            className={`
              fixed top-0 left-0 h-full w-72 max-w-[80vw] z-50 bg-(--bg)
              transform transition-transform duration-300 ease-in-out
              lg:static lg:h-auto lg:w-64 lg:max-w-none lg:z-0 lg:translate-x-0
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}
          >
            <div className="h-full lg:h-auto overflow-y-auto px-4 lg:px-0 py-4 lg:py-0 border-r border-gray-200 lg:border-none">
              {/* Close button - mobile only */}
              <div className="flex lg:hidden justify-between items-center mb-4">
                <span className="font-semibold text-(--text)">Filters</span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="text-(--text) text-xl px-2"
                  aria-label="Close filters"
                >
                  ✕
                </button>
              </div>

              <FilterSidebarContent />
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            {/* Toolbar - Desktop only */}
            <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-gray-200/40">
              <h1 className="text-2xl font-bold text-(--text)">
                All Products{' '}
                <span className="text-sm font-normal text-(--text)">
                  ({total} items)
                </span>
              </h1>
              <div className="flex items-center gap-4">
                <SortDropdown onSortChange={handleSortChange} />
              </div>
            </div>

            {/* Product Grid */}
            <div className="lg:h-[calc(90vh-5rem)] lg:overflow-y-auto transition-colors duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {products?.length > 0 ? (
                  products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <h4 className="text-(--text) col-span-full text-center py-10">
                    No Product Found
                  </h4>
                )}
              </div>
            </div>
          </main>
        </div>

        <Pagination onUpdatefilter={updateFilter} />
      </div>
    </div>
  );
};

export default ProductPage;