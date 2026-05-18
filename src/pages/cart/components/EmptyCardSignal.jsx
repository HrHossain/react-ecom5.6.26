
import { HiArrowLeft, HiShoppingBag } from 'react-icons/hi'
import { Link } from 'react-router'
const EmptyCardSignal = () => {
  return (
     <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex flex-col justify-center items-center px-4 transition-colors duration-300">
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-100 dark:border-zinc-800">
          <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-950/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <HiShoppingBag className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 dark:text-zinc-400 mb-6">Looks like you haven't added anything to your cart yet.</p>
          <Link 
          to={"/products"}
           className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2">
            <HiArrowLeft className="w-5 h-5" /> Continue Shopping
          </Link>
        </div>
      </div>
  )
}

export default EmptyCardSignal