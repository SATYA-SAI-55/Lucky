import React from 'react';

const ModuleCard: React.FC<{ title: string; description: string; category: string }> = ({ title, description, category }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg flex flex-col justify-between hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300">
        <div>
            <span className="inline-block bg-cyan-500/20 text-cyan-300 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3">{category}</span>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-slate-400 mb-4">{description}</p>
        </div>
        <div className="w-full mt-auto bg-slate-700 text-white font-semibold py-2 px-4 rounded-md text-center opacity-50 cursor-not-allowed">
            Component Detail
        </div>
    </div>
);

const Extensions: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-4 text-white">Key Modules & Contributions</h1>
      <p className="text-lg text-slate-300 text-center max-w-3xl mx-auto mb-12">
        The success of GeleNet is driven by a series of novel modules designed to tackle the specific challenges of Salient Object Detection in Optical Remote Sensing Images.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ModuleCard 
            title="Transformer-based Paradigm"
            description="The first transformer-driven ORSI-SOD solution, proposing a global-to-local paradigm that differs from existing CNN-based methods."
            category="Core Architecture"
        />
        <ModuleCard 
            title="D-SWSAM"
            description="A Direction-aware module using directional convolutions to enhance local interactions and tackle objects with various orientations in ORSIs."
            category="Attention Module"
        />
        <ModuleCard 
            title="SWSAM"
            description="A variant of D-SWSAM designed to locate salient objects in the highest-level features, focusing on position rather than orientation."
            category="Attention Module"
        />
         <ModuleCard 
            title="Knowledge Transfer Module (KTM)"
            description="Enhances context by modeling the correlation knowledge (product and sum) of middle-level features to generate more discriminative features."
            category="Context Module"
        />
         <ModuleCard 
            title="Pyramid Vision Transformer"
            description="Utilizes PVT as the backbone to model global long-range dependencies, which is critical for dealing with complex scenes and changeable objects."
            category="Backbone"
        />
         <ModuleCard 
            title="State-of-the-Art Results"
            description="Consistently outperforms existing methods on three public datasets, establishing a new benchmark for ORSI-SOD."
            category="Performance"
        />
      </div>
    </div>
  );
};

export default Extensions;