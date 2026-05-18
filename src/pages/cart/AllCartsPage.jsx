import useCart from "../../hooks/useCart";
import EmptyCardSignal from "./components/EmptyCardSignal";
import CartCard from "./components/CartCard";
import OrderSummary from "./components/OrderSummary";

export default function AllCartsPage() {
  const {cartItems} = useCart()
  
  // Calculations for Order Summary
  const originalSubtotal = cartItems.reduce((acc, item) => acc + item.total, 0);
  const finalDiscountedSubtotal = cartItems.reduce((acc, item) => acc + item.discountedTotal, 0);
  const totalSavings = originalSubtotal - finalDiscountedSubtotal;
  const shippingCost = finalDiscountedSubtotal > 100 || cartItems.length === 0 ? 0 : 15.00; // Free shipping over $100
  const grandTotal = finalDiscountedSubtotal + shippingCost;

  // Empty Cart UI State
  if (cartItems.length === 0) {
    return (
     <EmptyCardSignal/>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-slate-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight mb-8 flex items-center gap-3">
          Shopping Cart <span className="text-sm font-normal text-gray-500 bg-gray-200 dark:bg-zinc-800 px-3 py-1 rounded-full">{cartItems.length} Items</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => {
              const hasDiscount = item.discountPercentage > 0;
              return (
                <CartCard key={item.id} item={item} hasDiscount={hasDiscount}/>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
         <OrderSummary carts={cartItems}/>
        </div>
      </div>
    </div>
  );
}

