import React from 'react';
// @ts-ignore
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const eorssdData = [
  { name: 'R3Net', Sa: 0.8184, Fmax: 0.7498 },
  { name: 'EGNet', Sa: 0.8601, Fmax: 0.7880 },
  { name: 'ACCoNet', Sa: 0.9290, Fmax: 0.8837 },
  { name: 'CorrNet', Sa: 0.9289, Fmax: 0.8778 },
  { name: 'GeleNet (Ours)', Sa: 0.9376, Fmax: 0.8923 },
];

const orssdData = [
  { name: 'R3Net', Sa: 0.8141, Fmax: 0.7456 },
  { name: 'EGNet', Sa: 0.8721, Fmax: 0.8332 },
  { name: 'ACCoNet', Sa: 0.9437, Fmax: 0.9149 },
  { name: 'CorrNet', Sa: 0.9380, Fmax: 0.9129 },
  { name: 'GeleNet (Ours)', Sa: 0.9469, Fmax: 0.9254 },
];

const Outcomes: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-4 text-white">Experimental Outcomes</h1>
      <p className="text-lg text-slate-300 text-center max-w-3xl mx-auto mb-12">
        Extensive experiments on public datasets demonstrate that the proposed GeleNet outperforms relevant state-of-the-art methods. The charts below show quantitative comparisons on the EORSSD and ORSSD datasets.
      </p>

      <div className="bg-slate-800/50 p-4 sm:p-8 rounded-lg shadow-lg mb-8">
          <h2 className="text-2xl font-bold mb-6 text-cyan-400 text-center sm:text-left">Quantitative Comparison (EORSSD Dataset)</h2>
          <div className="w-full h-80">
            <ResponsiveContainer>
              <BarChart data={eorssdData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0.7, 1.0]} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                    cursor={{fill: '#334155'}}
                />
                <Legend wrapperStyle={{color: '#e2e8f0'}} />
                <Bar dataKey="Sa" fill="#22d3ee" name="S-measure (higher is better)" />
                <Bar dataKey="Fmax" fill="#64748b" name="Max F-measure (higher is better)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>

       <div className="bg-slate-800/50 p-4 sm:p-8 rounded-lg shadow-lg mb-8">
          <h2 className="text-2xl font-bold mb-6 text-cyan-400 text-center sm:text-left">Quantitative Comparison (ORSSD Dataset)</h2>
          <div className="w-full h-80">
            <ResponsiveContainer>
              <BarChart data={orssdData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0.7, 1.0]} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                    cursor={{fill: '#334155'}}
                />
                <Legend wrapperStyle={{color: '#e2e8f0'}} />
                <Bar dataKey="Sa" fill="#22d3ee" name="S-measure (higher is better)" />
                <Bar dataKey="Fmax" fill="#64748b" name="Max F-measure (higher is better)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>

      <div className="bg-slate-800/50 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4 text-cyan-400">Performance on ORSI-4199 Dataset</h2>
        <p className="text-slate-300 max-w-4xl mx-auto text-center">
            On the ORSI-4199 dataset, the largest and most challenging for ORSI-SOD, GeleNet continues to demonstrate impressive performance. It outperforms the second-best method by a significant margin (0.23%–1.63%) across various metrics and is one of only three methods to achieve a Mean Absolute Error (MAE) score below 0.03, with a score of just 0.0264.
        </p>
      </div>
    </div>
  );
};

export default Outcomes;