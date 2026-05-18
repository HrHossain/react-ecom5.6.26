import { useEffect, useState } from 'react'
import { HiMinus, HiOutlineRefresh, HiOutlineShieldCheck, HiOutlineTruck, HiPlus, HiStar } from 'react-icons/hi';
import useCart from '../../../../hooks/useCart';
import { priceCalculate } from '../../../../helpers/priceCalculate';

const SingleProductCard = ({product}) => {
    const {cartItems , addToCartBySinglePage} = useCart()
    const cartExist = cartItems.find(
      cart => cart.id === product.id
    )

const [quantity,setQuantity] = useState(cartExist?.quantity || 1)

    const incrementQuantity = () => {
    const { id } = product;
    if (!id) return;
    const updated = quantity + 1 
    setQuantity(updated);
    

};

    const decrementQuantity = () =>{
        const {id} = product
        if(!id) return;
        const updated = quantity > 0 ? quantity - 1 : 0
        setQuantity(updated)  
}

   
    const handleAddToCart = () =>{
      addToCartBySinglePage({...product,quantity})
      return;
    }
  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          
          {/* Image Gallery - Using aspect-square for consistency [cite: 52, 145] */}
          <div className="flex flex-col-reverse">
            <div className="mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                  <button key={index} className="relative h-24 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border dark:border-gray-700 overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-center object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="w-full aspect-square bg-gray-50 dark:bg-gray-950 rounded-2xl border dark:border-gray-800 overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-center object-contain p-8"
              />
            </div>
          </div>

          {/* Product Info [cite: 4, 32] */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                {product.title}
              </h1>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                {product.availabilityStatus}
              </span>
            </div>

            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <div className="flex items-center gap-4">
                <p className="text-3xl text-gray-900 dark:text-white font-bold">${product.price}</p>
                <p className="text-lg text-gray-500 line-through">${priceCalculate(product)}</p>
                <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                  {product.discountPercentage}% OFF
                </span>
              </div>
            </div>

            {/* Rating [cite: 154] */}
            <div className="mt-3 flex items-center">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                ))}
              </div>
              <p className="ml-3 text-sm text-gray-600 dark:text-gray-400">{product.rating} / 5 ({product.reviews.length} reviews)</p>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Description</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Actions [cite: 36, 43, 62] */}
            <div className="mt-8 flex items-center gap-6">
              <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg">
                <button 
                  onClick={decrementQuantity}
                  className="p-3 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-violet-400"
                >
                  <HiMinus className="h-5 w-5" />
                </button>
                <span className="px-4 font-bold text-gray-900 dark:text-white">{quantity}</span>
                <button 
                  onClick={incrementQuantity}
                  className="p-3 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-violet-400"
                >
                  <HiPlus className="h-5 w-5" />
                </button>
              </div>
              
              <button onClick={handleAddToCart} className="flex-1 bg-indigo-600 dark:bg-violet-600 text-white py-4 px-8 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
                Add to Cart
              </button>
            </div>

            {/* Trust Badges [cite: 60, 94] */}
            <div className="mt-10 border-t border-gray-200 dark:border-gray-800 pt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <HiOutlineTruck className="h-6 w-6 text-indigo-600 dark:text-violet-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">{product.shippingInformation}</span>
              </div>
              <div className="flex items-center gap-3">
                <HiOutlineShieldCheck className="h-6 w-6 text-indigo-600 dark:text-violet-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">{product.warrantyInformation}</span>
              </div>
              <div className="flex items-center gap-3">
                <HiOutlineRefresh className="h-6 w-6 text-indigo-600 dark:text-violet-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">{product.returnPolicy}</span>
              </div>
            </div>
          </div>
        </div>
  )
}

export default SingleProductCard