import { Link } from "react-router"
const CategoryCard = ({category}) => {
  return (
    <div className="group bg-(--bg) border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="p-5">
                <h3 className="text-lg font-bold text-(--text) group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition mb-5">
                  {category?.name}
                </h3>
               
                <Link
                 to={`/products/category/${category?.slug}`}
                 className="w-full mt-4 py-3 bg-(--bg) text-(--text) rounded-xl font-bold hover:opacity-90 transition cursor-pointer">
                  Go to {category?.name}
                </Link>
              </div>
            </div>
  )
}

export default CategoryCard