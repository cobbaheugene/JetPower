import React from 'react';
import Button from './Button';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/battery-background.mp4" type="video/mp4" />
        </video>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          The Future of Energy Storage
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Revolutionary battery technology that powers your world with unprecedented efficiency and reliability.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg">
            Order Now
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;