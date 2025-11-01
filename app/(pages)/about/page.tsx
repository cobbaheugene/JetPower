import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Technology Officer',
      image: '/team/sarah-chen.jpg',
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Engineering',
      image: '/team/michael-rodriguez.jpg',
    },
    {
      name: 'Dr. James Wilson',
      role: 'Research Director',
      image: '/team/james-wilson.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-black text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-24"
      >
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            Pioneering the Future of Energy
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300"
          >
            We're on a mission to revolutionize energy storage technology
            and accelerate the world's transition to sustainable energy.
          </motion.p>
        </div>

        {/* Vision Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24"
        >
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-gray-300 mb-6">
              We envision a world where clean, reliable energy is accessible to all.
              Through continuous innovation and dedication to excellence, we're building
              the foundation for a sustainable energy future.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">10+</div>
                <div className="text-sm text-gray-400">Years of Research</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                <div className="text-sm text-gray-400">Patents</div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px]">
            {/* Replace with actual image */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg"></div>
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl font-bold mb-12">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 + index * 0.2 }}
                className="bg-black/30 p-6 rounded-lg"
              >
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Our Journey</h2>
          <div className="space-y-12">
            <div className="flex">
              <div className="w-32 text-right pr-8">
                <div className="text-blue-400 font-bold">2020</div>
              </div>
              <div className="flex-1 relative pl-8 border-l-2 border-blue-400">
                <h3 className="text-xl font-bold mb-2">Company Founded</h3>
                <p className="text-gray-300">
                  Started with a vision to revolutionize energy storage
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="w-32 text-right pr-8">
                <div className="text-blue-400 font-bold">2022</div>
              </div>
              <div className="flex-1 relative pl-8 border-l-2 border-blue-400">
                <h3 className="text-xl font-bold mb-2">First Patent</h3>
                <p className="text-gray-300">
                  Breakthrough in battery cell technology
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="w-32 text-right pr-8">
                <div className="text-blue-400 font-bold">2025</div>
              </div>
              <div className="flex-1 relative pl-8 border-l-2 border-blue-400">
                <h3 className="text-xl font-bold mb-2">Global Expansion</h3>
                <p className="text-gray-300">
                  Opening facilities in Europe and Asia
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}