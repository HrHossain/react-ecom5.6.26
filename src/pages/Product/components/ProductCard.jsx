
import { HiOutlineShoppingBag, HiStar, HiOutlineHeart } from 'react-icons/hi';
import { Link } from 'react-router';
import useCart from '../../../hooks/useCart';
import { priceCalculate } from '../../../helpers/priceCalculate';

const ProductCard = ({ product }) => {
  const {addToCart} = useCart()
  return (
    <Link to={`/single-product/${product.id}`} className="group relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:cursor-pointer">
      
      {/* Image & Badges Area */}
      <div className="relative aspect-4/5 overflow-hidden bg-gray-100 dark:bg-gray-900">
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider shadow-lg">
            -{product.discountPercentage}%
          </span>
        )}

        {/* Stock Status Badge */}
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-md uppercase shadow-sm ${
          product.stock > 0 
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
            : 'bg-red-100 text-red-700'
        }`}>
          {product.availabilityStatus}
        </span>

        {/* Wishlist Button */}
        <button className="absolute bottom-3 right-3 p-2.5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-full text-gray-900 dark:text-white opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg">
          <HiOutlineHeart className="w-5 h-5" />
        </button>
      </div>

      {/* Product Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <p className="text-xs font-bold text-indigo-600 dark:text-violet-400 uppercase tracking-widest">
            {product.brand}
          </p>
          {/* Rating */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
            <HiStar className="w-3 h-3 text-amber-400" />
            <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">{product.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight mb-2 truncate group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition">
          {product.title}
        </h3>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {product.discountPercentage > 0 && (
              <span className="text-xs text-gray-400 line-through">${priceCalculate(product)}</span>
            )}
            <span className="text-2xl font-black text-gray-900 dark:text-white">
              ${product.price}
            </span>
          </div>
          
          <button onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              addToCart(product)
            }} className="p-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-violet-600 dark:hover:bg-violet-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95">
                  <HiOutlineShoppingBag className="w-6 h-6" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;