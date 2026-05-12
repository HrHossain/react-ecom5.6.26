import { useQuery } from "@tanstack/react-query"
import { api } from "../../../api/axios"
import CategorySkeleton from "./CategorySkeleton";
import { Link, useParams, useSearchParams } from "react-router";
import { useState } from "react";

const FilterSidebarContent = () => {
  const {catName:categoryparams} = useParams()
  const [catName,setCatName] = useState(categoryparams ?? "All")
  const { 
  data: categories, 
  isLoading
} = useQuery({
  queryKey: ["products", "categories"],
  queryFn: async () => {
    const { data } = await api.get('products/category-list');
    return data;
  },
  
  staleTime: 1000 * 60 * 60, 
});

if(isLoading){
  return <CategorySkeleton/>
}
  
  return(
    <div className=" [direction:rtl]  fixed inset-0 top-20 h-[calc(70vh-5rem)] overflow-y-scroll pr-4 
                 scrollbar-
                 space-y-8 transition-colors duration-300">
    <div className="[direction:ltr] pl-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Categories <span className="text-bold italic text-red-600 border rounded-full p-1">{categories.length}</span></h3>
      <div className="space-y-2">
        <p className="text-gray-600 dark:text-gray-400">
            Showing all products in <span className="font-bold text-gray-900 dark:text-white">"{catName}"</span></p>
            <hr className="border-gray-500" />

        {
          categories.length > 0 ? categories.map(cat=>(
             <div className='space-y-2 p-2  bg-gray-900 hover:bg-gray-800'  key={cat}>
            <Link to={`/products/category/${cat}`}  className={(cat === categoryparams) ? "text-blue-800" : "text-(--text)" }>{cat}</Link>
            
            </div>
          )) : null
        }
      </div>
    </div>
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Price Range</h3>
      <input type="range" className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
      <div className="flex justify-between mt-2 text-sm text-gray-500">
        <span>$0</span><span>$2000</span>
      </div>
    </div>
  </div>
  )
}

export default FilterSidebarContent