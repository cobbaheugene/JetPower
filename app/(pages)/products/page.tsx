import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const ProductsPage = () => {
  const products = [
    {
      id: 'ev-100',
      name: 'EV-100 Series',
      description: 'High-capacity battery for electric vehicles',
      specs: ['100 kWh capacity', '350 kW peak power', '8 year warranty'],
      image: '/images/ev-100.jpg'
    },
    {
      id: 'grid-storage',
      name: 'GridStore X',
      description: 'Industrial-grade energy storage solution',
      specs: ['1 MWh capacity', 'Scalable design', '15 year lifespan'],
      image: '/images/grid-storage.jpg'
    },
    {
      id: 'home-battery',
      name: 'HomePower',
      description: 'Residential energy storage system',
      specs: ['13.5 kWh capacity', 'Solar integration', 'Smart home compatible'],
      image: '/images/home-battery.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl font-bold mb-4 text-center"
        >
          Our Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl text-gray-400 text-center mb-16"
        >
          Discover our range of revolutionary energy storage solutions
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
              className="bg-gray-800 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-transform duration-300"
            >
            
              <div className="aspect-w-16 aspect-h-9 bg-gray-700">
                {/* Replace with actual image */}
                <div className="w-full h-64 bg-gray-700"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                <p className="text-gray-400 mb-6">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="text-gray-300 flex items-center">
                      <span className="mr-2">•</span>
                      {spec}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}