import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const GlobeAnimation = dynamic(() => import('../../../components/3d/GlobeAnimation'), {
  ssr: false,
});

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-black text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-24"
      >
        <div className="max-w-4xl mx-auto mb-16">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            Powering a Sustainable Future
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300"
          >
            Our commitment to environmental stewardship drives everything we do
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Environmental Impact</h2>
            <div className="space-y-6">
              <div className="bg-black/30 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Carbon Footprint Reduction</h3>
                <p className="text-gray-300">
                  Our manufacturing process reduces CO2 emissions by 75% compared to traditional methods
                </p>
              </div>
              <div className="bg-black/30 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Recyclable Materials</h3>
                <p className="text-gray-300">
                  95% of our battery components are recyclable and can be repurposed
                </p>
              </div>
              <div className="bg-black/30 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Clean Energy Production</h3>
                <p className="text-gray-300">
                  Our facilities are powered by 100% renewable energy sources
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="h-[500px] relative"
          >
            {/* 3D Globe Animation will be rendered here */}
            <div className="w-full h-full">
              <GlobeAnimation />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Our Green Initiative</h2>
          <p className="text-gray-300 mb-8">
            By 2030, we aim to achieve complete carbon neutrality across our entire supply chain
          </p>
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">75%</div>
              <div className="text-sm text-gray-400">Carbon Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">95%</div>
              <div className="text-sm text-gray-400">Recyclable Parts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
              <div className="text-sm text-gray-400">Renewable Energy</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}