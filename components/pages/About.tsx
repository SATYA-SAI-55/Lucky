import React from 'react';

const TeamMember: React.FC<{ name: string; role: string; imageUrl: string }> = ({ name, role, imageUrl }) => (
    <div className="text-center text-slate-300">
        <img className="mx-auto h-24 w-24 rounded-full object-cover" src={imageUrl} alt={name} />
        <h3 className="mt-4 text-lg font-medium text-white">{name}</h3>
        <p className="text-cyan-400">{role}</p>
    </div>
);

const About: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-4 text-white">About the Authors</h1>
      <p className="text-lg text-slate-300 text-center max-w-3xl mx-auto mb-12">
        This research is the result of a collaboration between leading academics from Shanghai University and Stony Brook University, specializing in computer vision and image processing.
      </p>

      <div className="bg-slate-800/50 p-8 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-center mb-8 text-cyan-400">Research Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            <TeamMember name="Gongyang Li" role="Postdoctoral Researcher" imageUrl="https://picsum.photos/seed/gongyang/200" />
            <TeamMember name="Zhen Bai" role="Ph.D. Graduate" imageUrl="https://picsum.photos/seed/zhen/200" />
            <TeamMember name="Zhi Liu" role="Professor & Senior Member, IEEE" imageUrl="https://picsum.photos/seed/zhi/200" />
            <TeamMember name="Xinpeng Zhang" role="Professor & Member, IEEE" imageUrl="https://picsum.photos/seed/xinpeng/200" />
            <TeamMember name="Haibin Ling" role="Professor & Fellow, IEEE" imageUrl="https://picsum.photos/seed/haibin/200" />
        </div>
      </div>
      
      <div className="bg-slate-800/50 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4 text-cyan-400">Collective Expertise</h2>
        <p className="text-slate-300 max-w-4xl mx-auto text-center">
            The authors bring a wealth of experience in computer vision, machine learning, image processing, and saliency detection. Their work focuses on developing novel architectures and pushing the boundaries of what's possible in visual understanding, with applications ranging from medical imaging to remote sensing.
        </p>
      </div>
    </div>
  );
};

export default About;