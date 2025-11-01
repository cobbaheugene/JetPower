import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const BatteryModel = dynamic(() => import('../../../components/3d/BatteryModel'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] flex items-center justify-center">
      <div className="animate-pulse">Loading 3D Model...</div>
    </div>
  ),
});

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-24"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            Revolutionary Battery Technology
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300 mb-12"
          >
            Experience the next generation of energy storage technology
          </motion.p>
        </div>

        <div className="h-[600px] w-full relative">
          <Suspense fallback={<div>Loading...</div>}>
            <BatteryModel />
          </Suspense>
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="bg-gray-900 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Advanced Cell Structure</h3>
            <p className="text-gray-400">
              Our proprietary cell structure maximizes energy density while maintaining stability.
            </p>
          </div>
          <div className="bg-gray-900 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Thermal Management</h3>
            <p className="text-gray-400">
              Intelligent cooling system ensures optimal performance in any condition.
            </p>
          </div>
          <div className="bg-gray-900 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Smart Integration</h3>
            <p className="text-gray-400">
              Seamlessly connects with your vehicle's systems for real-time optimization.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}