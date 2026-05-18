import  { useRef } from 'react';
import { Link } from 'react-router';
import { HiPrinter, HiDownload, HiArrowLeft } from 'react-icons/hi';
import useCart from '../../hooks/useCart';

// Mock Invoice Metadata & Items Data structure
const invoiceData = {
  invoiceId: "INV-2026-8941",
  createdDate: "May 18, 2026",
  dueDate: "June 02, 2026",
  customer: {
    name: "Mofazzel Hossain",
    email: "mofazzelhossain185@gmail.com",
    address: "123 kolabagan, Dhaka, Bangladesh"
  },
  company: {
    name: "E-Com Shop Ltd.",
    address: "456 Commerce Avenue, Dhaka 1212",
    email: "e-shop@ecomshop.com"
  },
  
};

export default function InvoicePage() {
    const {cartItems} = useCart()
  const invoiceRef = useRef();

  // --- Derived Calculation Computations ---
  // Calculates cumulative sum of individual product items line subtotals
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);


  // Uses native browser rendering to trigger native page print modal layouts safely
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      
      {/* Invoice Control Buttons Header Row (Hidden During Paper Printing Actions) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap justify-between items-center gap-4 print:hidden">
        <Link to={"/cart"} className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
          <HiArrowLeft /> Back to cart
        </Link>
        <div className="flex gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          >
            <HiPrinter className="w-4 h-4" /> Print Invoice
          </button>
        </div>
      </div>

      {/* Main Printable Document Canvas Container Wrapper Block */}
      <div 
        ref={invoiceRef}
        className="max-w-4xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 sm:p-12 shadow-sm transition-all duration-200 print:shadow-none print:border-none print:p-0"
      >
        {/* Document Header Section Box */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
          <div>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight mb-2">E-SHOP.</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
              {invoiceData.company.address}<br />
              {invoiceData.company.email}
            </p>
          </div>
          <div className="sm:text-right">
            <h1 className="text-xl font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-2">Invoice</h1>
            <div className="text-sm font-mono text-gray-600 dark:text-gray-400">ID: {invoiceData.invoiceId}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">Date: {invoiceData.createdDate}</div>
          </div>
        </div>

        {/* Client Metadata and Delivery/Billing Target Details Grid Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-b border-gray-100 dark:border-gray-800">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">Billed To</p>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">{invoiceData.customer.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
              {invoiceData.customer.address}<br />
              {invoiceData.customer.email}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">Payment Meta</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Due Date</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{invoiceData.dueDate}</p>
          </div>
        </div>

        {/* Line Items Calculations Data Table View */}
        <div className="overflow-x-auto py-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                <th className="pb-3 pl-2">Product Details</th>
                <th className="pb-3 text-center">Qty</th>
                <th className="pb-3 text-right">Unit Price</th>
                <th className="pb-3 text-right pr-2">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
              {cartItems.map((item) => (
                <tr key={item.id} className="text-gray-700 dark:text-gray-300">
                  <td className="py-4 pl-2 font-medium text-gray-900 dark:text-white">{item.title}</td>
                  <td className="py-4 text-center font-mono">{item.quantity}</td>
                  <td className="py-4 text-right font-mono">${item.price.toFixed(2)}</td>
                  <td className="py-4 text-right font-semibold font-mono pr-2 text-gray-900 dark:text-white">
                    {/* Explicit Inline Line-Item Calculations Formula Output */}
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Total Summary Calculation Financial Block Segment layout */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 flex justify-end">
          <div className="w-full sm:w-64 space-y-3 text-sm font-medium text-gray-500 dark:text-gray-400">
            
            <div className="flex justify-between items-center text-base pt-3 border-t border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white font-bold">
              <span>Total Balance</span>
              <span className="text-xl font-black font-mono">${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer Invoice Terms & Disclaimers Content */}
        <div className="mt-12 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Thank you for your purchase. If you have any inquiries regarding this transactional document, contact support.
          </p>
        </div>

      </div>
    </div>
  );
}