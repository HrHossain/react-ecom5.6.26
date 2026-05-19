import { HiShoppingBag } from 'react-icons/hi'
import { useNavigate } from 'react-router'
const OrderSummary = ({carts}) => {
    const navigation = useNavigate()
   const subtotal = carts.reduce((acc,item)=>acc + (item.quantity * item.price),0)
  
  return (
     <div className="lg:col-span-4 sticky top-24 bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-gray-200/80 dark:border-zinc-800 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <HiShoppingBag className="text-indigo-600 dark:text-indigo-400" />
        Order Summary
      </h2>
            
            {/* product name and quantity */}

            <div className="space-y-4 text-sm">
             
                {
                    carts.length > 0 ? carts.map(cart =>{
                        const total = (cart.quantity * cart.price).toFixed(2)
                        return (
                            <div key={cart.id}
                    className="flex justify-between text-gray-500 dark:text-zinc-400 border px-2 py-2"><span>{cart.title}</span> 
                    <div>
                    <span> ({cart.quantity} ✖ {cart.price} ) =  </span>
                    <span className="font-medium text-white">${total}</span>
                    </div>
                    </div>
                        )
                    }) : <p>add something to buy and enjoy the life</p>
                }
                  
                
              
            </div>
            <div className="space-y-4 text-sm">
              
              <div className="border-t border-gray-100 dark:border-zinc-800 pt-4 mt-4 flex justify-between text-base font-bold text-gray-900 dark:text-slate-100">
                <span>Grand Total</span>
                <span className="text-xl text-indigo-600 dark:text-indigo-400">${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={() => navigation("/invoice")} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-4 rounded-xl mt-6 transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98]">
              Proceed to Checkout
            </button>
            
            <div className="mt-4 text-center">
              <span className="text-xs text-gray-400 dark:text-zinc-500">
                🔒 Secure Checkout Guaranteed
              </span>
            </div>
          </div>
  )
}

export default OrderSummary