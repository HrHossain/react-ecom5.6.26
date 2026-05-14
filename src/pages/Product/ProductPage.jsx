import { useState } from 'react'
import SortDropdown from './components/SortDropdown'
import FilterSidebarContent from './components/FilterSidebarContent';
import ProductCard from './components/ProductCard';
import { useLoaderData, useNavigate, useSearchParams } from 'react-router';
import Pagination from './components/Pagination';
import Search from './components/Search';

const ProductPage = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const {products,total} = useLoaderData()
   const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
   
  const updateFilter = (updates) => {
  const params = new URLSearchParams(
    searchParams
  );

  Object.entries(updates).forEach(
    ([key, value]) => {

      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
  );
   const pathname =
    params.get("q")
      ? "/products/search"
      : "/products";

  navigate({
    pathname,
    search: params.toString(),
  });
  
};

  const handleSortChange = (sortBy, order) => {
    const newSortConfig = {
    sortBy,
    order,
  };
  updateFilter(newSortConfig)
};

  return (
   <div className="min-h-screen bg-(--bg)  transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Search onSearch = {updateFilter}/>
        {/* Mobile Filter Toggle */}
        <div className="flex md:hidden items-center justify-between  mb-6 ">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-(--bg) border border-(--text) text-(--text) rounded-lg  "
          >X
            <span>Filters</span>
          </button>
         
        </div>

        <div className='flex gap-8 '>
            <aside className={` inset-y-0 left-0 z-40 w-64 bg-(--bg) transform transition-transform lg:relative lg:translate-x-0 lg:z-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className='h-full lg:h-auto overflow-y-auto px-4 lg:px-0 border-r border-gray-200 lg:border-none'>
                <FilterSidebarContent/>  
            </div>
           
            </aside>
             

             {/* Main Content Area */}
          <main className="flex-1">
            {/* Toolbar - Desktop */}
            <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-gray-200/40 ">
              <h1 className="text-2xl font-bold text-(--text) ">All Products <span className="text-sm font-normal text-(--text)">({total} items)</span></h1>
              <div className="flex items-center gap-4">
                <SortDropdown onSortChange={handleSortChange}/>
                </div>
              </div>
         

            {/* Product Grid */}
            <div className='h-[calc(90vh-5rem)] overflow-y-auto   transition-colors duration-300'>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {
                products?.length > 0 ? products.map(product => <ProductCard key={product.id} product={product}/>): <h4>No Product Found</h4>
              }
            </div>
            </div>
          </main>
           
        </div>
        <Pagination onUpdatefilter = {updateFilter}/>
    </div>
   </div>
  )
}

export default ProductPage