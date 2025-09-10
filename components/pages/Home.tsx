import React from 'react';

// FIX: Replaced `JSX.Element` with `React.ReactNode` to resolve the "Cannot find namespace 'JSX'" error.
const Card: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-cyan-500 text-white mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-slate-400">{description}</p>
    </div>
);


const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
        Salient Object Detection in Optical Remote Sensing Images Driven by <span className="text-cyan-400">Transformer</span>
      </h1>
      <p className="max-w-3xl mx-auto text-lg text-slate-300 mb-12">
        This paper proposes a novel Global Extraction Local Exploration Network (GeleNet) for ORSI-SOD. GeleNet first adopts a transformer backbone to generate feature embeddings with global long-range dependencies, then employs specialized modules to enhance local and cross-level interactions, outperforming state-of-the-art methods.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          <Card 
            title="Novel GeleNet Paradigm"
            description="Introducing a new global-to-local paradigm, GeleNet uses a transformer backbone to establish global relationships before performing local enhancement."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
           <Card 
            title="Advanced Attention Modules"
            description="Direction-aware (D-SWSAM) and standard (SWSAM) attention modules enhance features by perceiving orientation and improving localization."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>}
          />
           <Card 
            title="Knowledge Transfer"
            description="A Knowledge Transfer Module (KTM) models contextual correlation between features to generate more discriminative results for saliency prediction."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
          />
      </div>
    </div>
  );
};

export default Home;