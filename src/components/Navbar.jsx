import { useState} from 'react';
import { HiOutlineShoppingBag, HiOutlineUser, HiMenu, HiX, HiSun, HiMoon } from 'react-icons/hi';
import useTheme from '../hooks/useTheme';
import { Link } from 'react-router';


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
 const {theme , setTheme} = useTheme()
  return (
    <nav className="sticky top-0 z-50 w-full bg-(--bg) border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-indigo-600  cursor-pointer">
              E-<span className="text-(--text)-900 text-(--text)">STORE</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {['Home', 'Products', 'Categories', 'Deals'].map((item) => (
              <Link
                key={item} 
                to ={`/${item.toLowerCase()}`} 
                className="text-(--text)  hover:cursor-pointer hover:text-blue-400 font-medium transition"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Icons & Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle  */}
            <button 
              
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-400 rounded-full transition"
              aria-label="Toggle Theme"
            >
              { theme === "dark" ? <HiSun onClick={()=>setTheme("light")} className="w-6 h-6" /> : <HiMoon onClick={()=>setTheme("dark")} className="w-6 h-6 text-(--text)" />}
            </button>

            {/* <button className="hidden sm:block p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
              <HiOutlineSearch className="w-6 h-6" />
            </button> */}

            <button className="p-2 text-black-600 dark:text-gray-300  hover:bg-gray-400 rounded-full transition relative">
              <HiOutlineShoppingBag className="w-6 h-6 text-(--text)" />
              <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                3
              </span>
            </button>

            <button className="hidden sm:block p-2 text-gray-600 dark:text-gray-300  hover:bg-gray-400 rounded-full transition">
              <HiOutlineUser className="w-6 h-6 text-(--text)" />
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600 dark:text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['Home', 'Products', 'Categories', 'Deals'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="block px-3 py-2 text-base font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;