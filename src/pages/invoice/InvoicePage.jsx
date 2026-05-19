import { Link } from 'react-router';
import { HiPrinter, HiArrowLeft } from 'react-icons/hi';
import InvoicePrintCanvas from './components/InvoicePrintCanvas';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

export default function InvoicePage() {
  const printRef = useRef()
  const handlePrint = useReactToPrint({
    contentRef: printRef
  })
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
      <InvoicePrintCanvas ref={printRef} />

    </div>
  );
}