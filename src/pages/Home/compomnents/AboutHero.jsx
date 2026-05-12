import React from 'react';
import { HiOutlineRocketLaunch, HiOutlineShieldCheck, HiOutlineSparkles } from 'react-icons/hi2';

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-(--bg)  transition-colors duration-300">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-(--text) bg-(--bg) dark:bg-indigo-900/30 rounded-full">
              Our Story
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-(--text)  leading-tight">
              Redefining the <span className="text-indigo-600 dark:text-violet-400">Digital Shopping</span> Experience.
            </h1>
            <p className="mt-6 text-lg text-(--text) opacity-75 leading-relaxed">
              Founded in 2024, our e-shop was built on the belief that premium technology should be accessible, sustainable, and beautifully designed. We don't just sell products; we curate experiences[cite: 6].
            </p>

            {/* Value Props */}
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg">
                  <HiOutlineShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="text-(--text)  font-medium">Secure & Trusted Payments [cite: 14]</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg">
                  <HiOutlineRocketLaunch className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="text-(--text) font-medium">Global Fast-Track Shipping</span>
              </div>
            </div>
          </div>

          {/* Visual Element / Image Placeholder */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 [cite: 9, 11]">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-(--bg)  p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 hidden sm:block [cite: 11]">
              <p className="text-3xl font-bold text-indigo-600">10k+</p>
              <p className="text-sm text-(--text) opacity-75">Happy Customers</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;