import React from 'react';
import Button from './Button';

const SpecsSection: React.FC = () => {
  const specifications = [
    {
      category: "Performance",
      specs: [
        { label: "Energy Capacity", value: "100 kWh" },
        { label: "Peak Power Output", value: "350 kW" },
        { label: "Charging Time (0-80%)", value: "20 minutes" },
        { label: "Cycle Life", value: "5000+ cycles" }
      ]
    },
    {
      category: "Physical",
      specs: [
        { label: "Weight", value: "485 kg" },
        { label: "Dimensions", value: "1850 x 1300 x 150 mm" },
        { label: "Operating Temperature", value: "-20°C to 60°C" },
        { label: "Cooling System", value: "Liquid Cooled" }
      ]
    }
  ];

  return (
    <section id="specs" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Specifications</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Industry-leading specifications that set new standards for energy storage
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {specifications.map((section, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6">{section.category}</h3>
              <div className="space-y-4">
                {section.specs.map((spec, specIndex) => (
                  <div key={specIndex} className="flex justify-between items-center">
                    <span className="text-gray-600">{spec.label}</span>
                    <span className="font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg">
            Download Full Specifications
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;