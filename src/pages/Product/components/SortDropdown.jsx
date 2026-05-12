import  { useState } from 'react';


const SortDropdown = ({ onSortChange }) => {
  const [selectedLabel, setSelectedLabel] = useState("Newest");

  const sortOptions = [
    { label: "Price: Low to High", sortBy: "price", order: "asc" },
    { label: "Price: High to Low", sortBy: "price", order: "desc" },
    { label: "Rating: Top Rated", sortBy: "rating", order: "desc" },
    { label: "Title: A to Z", sortBy: "title", order: "asc" },
    { label: "Title: Z to A", sortBy: "title", order: "desc" },
  ];

  const handleSort = (option) => {
    setSelectedLabel(option.label);
    onSortChange(option.sortBy, option.order); 
  };

  return (
    <div className="relative group inline-block">
      <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white transition bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        Sort by: <span className="text-gray-900 dark:text-white font-bold">{selectedLabel}</span>
       
      </button>

      {/* Dropdown Menu */}
      <div className="absolute right-0  w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 bg-(--bg)  border border-gray-100  rounded-xl shadow-xl overflow-hidden">
        <div className="py-2">
          {sortOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSort(option)}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SortDropdown;