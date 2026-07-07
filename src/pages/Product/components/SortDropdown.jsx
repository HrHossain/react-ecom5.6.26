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
      <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-(--text) hover:text-indigo-600  transition bg-(--bg) border border-gray-200 dark:border-gray-700 rounded-lg">
        Sort by: <span className="text-(--text) font-bold">{selectedLabel}</span>
       
      </button>

      {/* Dropdown Menu */}
      <div className="absolute right-0  w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 bg-(--bg)  border border-gray-100  rounded-xl shadow-xl overflow-hidden">
        <div className="py-2">
          {sortOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSort(option)}
              className="w-full text-left px-4 py-2.5 text-sm text-(--text)  hover:bg-indigo-50 hover:font-bold transition"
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