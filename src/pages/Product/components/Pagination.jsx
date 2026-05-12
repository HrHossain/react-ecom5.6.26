
import { useLoaderData } from 'react-router';

const Pagination = ({onUpdatefilter}) => {
    const { limit, total, skip } = useLoaderData();
    const numSkip = Number(skip);
    const numLimit = Math.max(Number(limit), 30);
    const currentPage = Math.floor(numSkip / numLimit) + 1;
    const totalPages = Math.ceil(Number(total) / numLimit);
  return (
    <div className="flex justify-center items-center gap-2 mt-10 mb-20">
  {/* Previous Button */}
  <button
    disabled={currentPage === 1}
    
    className="px-4 py-2 border text-(--text) rounded-lg disabled:opacity-50 bg-(--bg) dark:border-(--text)"
  >
    Previous
  </button>

  {/* Page Numbers */}
  {[...Array(totalPages)].map((_, index) => {
    const pageNum = index + 1;
    // শুধু প্রথম, শেষ এবং বর্তমান পেজের আশেপাশের ৩টি পেজ দেখানোর জন্য logic (Optional)
    return (
      <button
        key={pageNum}
        onClick={() => onUpdatefilter({skip: (pageNum - 1) * numLimit,limit:30})}
        className={`w-10 h-10 rounded-lg border transition ${
          currentPage === pageNum
            ? "bg-indigo-600 text-white border-indigo-600"
            : "hover:bg-gray-100 dark:hover:bg-gray-700 dark:border-gray-700"
        }`}
      >
        {pageNum}
      </button>
    );
  })}

  {/* Next Button */}
  <button
    disabled={currentPage === totalPages}
    onClick={() => onUpdatefilter({skip :currentPage * numLimit,limit:30})}
   className="px-4 py-2 border text-(--text) rounded-lg disabled:opacity-50 bg-(--bg) dark:border-(--text)"
  >
    Next
  </button>
</div>
  )
}

export default Pagination