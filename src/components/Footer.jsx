
import { 
  FaGithub, FaTwitter, FaLinkedin, FaInstagram 
} from 'react-icons/fa';
import { 
  HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker 
} from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              E-<span className="text-gray-900 dark:text-white">STORE</span>
            </span>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Premium gear for the modern creator. Elevate your digital experience with our curated hardware.
            </p>
            <div className="flex space-x-4">
              {[FaGithub, FaTwitter, FaLinkedin, FaInstagram].map((Icon, index) => (
                <a key={index} href="#" className="text-gray-400 hover:text-indigo-600 dark:hover:text-violet-400 transition">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-6">
              Shop
            </h3>
            <ul className="space-y-4">
              {['All Products', 'Categories', 'Featured', 'New Arrivals'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-6">
              Support
            </h3>
            <ul className="space-y-4">
              {['Contact Us', 'Shipping Policy', 'Returns', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <HiOutlinePhone className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>+1 (555) 000-0000</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <HiOutlineMail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>support@techstore.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <HiOutlineLocationMarker className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>123 Tech Avenue, Silicon Valley</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {currentYear} TechStore. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;