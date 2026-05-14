import React, { useState } from 'react';
import { useLoaderData,Link } from 'react-router';
import SingleProductCard from './components/SingleProductCard';


const SingleProductPage = () => {
 const product = useLoaderData()
 

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <h1 className='text-center text-(--text) font-bold text-5xl py-6'>
            From
            "<Link className='text-blue-700' to={`/products/category/${product.category}`}>{product.category}</Link>" Category
        </h1>
        <SingleProductCard product={product}/>
      </div>
    </div>
  );
};

export default SingleProductPage;

