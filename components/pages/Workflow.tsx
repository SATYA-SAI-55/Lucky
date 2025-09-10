import React from 'react';

interface StepProps {
    num: number;
    title: string;
    description: string;
    isLast?: boolean;
}

const WorkflowStep: React.FC<StepProps> = ({ num, title, description, isLast = false }) => (
    <div className="flex">
        <div className="flex flex-col items-center mr-4">
            <div>
                <div className="flex items-center justify-center w-10 h-10 border-2 border-cyan-400 rounded-full">
                    <span className="text-lg font-bold text-cyan-400">{num}</span>
                </div>
            </div>
            {!isLast && <div className="w-px h-full bg-slate-600"></div>}
        </div>
        <div className="pb-8">
            <p className="mb-2 text-xl font-bold text-white">{title}</p>
            <p className="text-slate-400">{description}</p>
        </div>
    </div>
);


const Workflow: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-4 text-white">GeleNet Pipeline</h1>
      <p className="text-lg text-slate-300 text-center max-w-3xl mx-auto mb-12">
        GeleNet follows a three-stage structure: a feature extractor for basic feature generation, three modules for feature interaction/enhancement, and a saliency predictor.
      </p>

      <div className="max-w-2xl mx-auto bg-slate-800/50 p-8 rounded-lg shadow-lg">
          <WorkflowStep 
              num={1} 
              title="Transformer Feature Extraction" 
              description="A Pyramid Vision Transformer (PVT) is used as the backbone to extract four-level basic global features with long-range dependencies from the input ORSI." 
          />
          <WorkflowStep 
              num={2} 
              title="Low-level Feature Enhancement" 
              description="The Direction-aware Shuffle Weighted Spatial Attention Module (D-SWSAM) is applied to the lowest-level features to extract orientation information and enhance local details." 
          />
          <WorkflowStep 
              num={3} 
              title="Cross-level Contextual Interaction" 
              description="The Knowledge Transfer Module (KTM) activates cross-level interactions between two middle-level features to generate discriminative features." 
          />
          <WorkflowStep 
              num={4} 
              title="High-level Feature Enhancement" 
              description="A variant (SWSAM) is used on the highest-level features to achieve local location enhancement, accurately identifying where salient objects are." 
          />
          <WorkflowStep 
              num={5} 
              title="Saliency Prediction" 
              description="Finally, an effective partial decoder is used as the saliency predictor to generate the final saliency map from the outputs of the enhanced features." 
              isLast={true}
          />
      </div>
    </div>
  );
};

export default Workflow;