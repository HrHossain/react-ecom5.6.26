import { useState } from 'react'
import { Link } from 'react-router'
import { HiMinus, HiPlus, HiTrash } from 'react-icons/hi'
import useCart from '../../../hooks/useCart'

const CartCard = ({item,hasDiscount}) => {
    const {updateQuantity , deleteCart} = useCart()
    const [quantity,setQuantity ] = useState(item.quantity)
    const incrementQuantity = () =>{
        const {id} = item
        if(!id) return;
        const updated = quantity + 1
            updateQuantity(id , updated)
            setQuantity(updated)
              
    }

    const decrementQuantity = () =>{
        const {id} = item
        if(!id) return;
            const updated =  quantity > 0 ? quantity-1 : 0
            updateQuantity(id , updated)
            setQuantity(updated)       
    }
   
  return (
    <div
                  
                  className="bg-(--bg) rounded-2xl p-4 sm:p-6 border border-gray-200/80 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center gap-6 transition-all hover:shadow-md"
                >
                  {/* Product Thumbnail */}
                  <Link
                  to={`/single-product/${item.id}`}
                   className="w-24 h-24 bg-(--bg) rounded-xl overflow-hidden p-2 shrink-0 flex items-center justify-center">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 w-full text-center sm:text-left">
                    <h3 className="text-lg font-semibold text-(--text) mb-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
                      <span className="text-(--text) font-bold">
                        ${item.price}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs bg-(--bg) text-(--text)/80 dark:text-emerald-400 px-2 py-0.5 rounded font-medium">
                          {item.discountPercentage}% OFF
                        </span>
                      )}
                    </div>

                    {/* Quantity Controls & Delete */}
                    <div  className="flex items-center justify-center sm:justify-start gap-4">
                      <div className="flex items-center border border-gray-200 dark:border-zinc-700 rounded-lg bg-(--bg)">
                        <button
                          onClick={decrementQuantity}
                          className="p-2 text-gray-500 hover:text-(--text) transition"
                        >
                          <HiMinus className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-medium text-sm w-12 text-center text-(--text)">{item.quantity}</span>
                        <button
                          onClick={incrementQuantity}
                          className="p-2 text-gray-500 hover:text-(--text) transition"
                        >
                          <HiPlus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={()=>deleteCart(item.id)}
                        className="text-gray-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20"
                        title="Remove item"
                      >
                        <HiTrash className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
       
    </div>
  )
}

export default CartCard