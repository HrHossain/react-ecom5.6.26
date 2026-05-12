import React from 'react';
import { HiOutlineUserGroup, HiOutlineGlobeAlt, HiOutlineLightBulb } from 'react-icons/hi2';

const AboutSection = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            More Than Just a <span className="text-indigo-600 dark:text-violet-400">Store</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We are a team of tech enthusiasts dedicated to bringing you the best digital tools 
            with a focus on quality, sustainability, and innovation.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mission Card */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-6">
              <HiOutlineLightBulb className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To empower creators by providing high-performance gear that bridges the gap 
              between imagination and reality.
            </p>
          </div>

          {/* Community Card */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-6">
              <HiOutlineUserGroup className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Community First</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We believe in growing together. Our platform supports thousands of developers 
              and designers worldwide.
            </p>
          </div>

          {/* Global Impact Card */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-6">
              <HiOutlineGlobeAlt className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Sustainability</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our packaging is 100% recyclable. We partner with eco-friendly logistics 
              to reduce our carbon footprint.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;