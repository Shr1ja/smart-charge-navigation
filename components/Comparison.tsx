import React from 'react';
import { SectionId } from '../types';
import { Check, X } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section id={SectionId.Comparison} className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why We Lead the Pack</h2>
          <p className="text-gray-400">See how Smart Charge Navigator compares to standard GPS and other EV tools.</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl">
          <table className="w-full text-left border-collapse bg-dark-950">
            <thead>
              <tr>
                <th className="py-6 px-6 text-lg font-semibold text-gray-400 border-b border-gray-800">Features</th>
                <th className="py-6 px-6 text-xl font-bold text-white border-b border-gray-800 bg-gradient-to-b from-cyan-500/20 via-violet-500/5 to-transparent min-w-[200px] border-t-4 border-t-cyan-500">Smart Charge Nav</th>
                <th className="py-6 px-6 text-lg font-semibold text-gray-400 border-b border-gray-800 min-w-[200px]">Standard Maps</th>
                <th className="py-6 px-6 text-lg font-semibold text-gray-400 border-b border-gray-800 min-w-[200px]">Basic EV Planners</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {[
                { feature: "Predictive Charger Availability", us: true, others1: false, others2: false },
                { feature: "Indian Grid Load Analysis", us: true, others1: false, others2: false },
                { feature: "Real-Time Energy Consumption Optimization", us: true, others1: false, others2: true },
                { feature: "Dynamic Pricing & Cost Routing", us: true, others1: false, others2: false },
                { feature: "Multi-Criteria Route Scoring", us: true, others1: true, others2: false },
                { feature: "Battery Health Integration", us: true, others1: false, others2: false },
              ].map((row, idx) => (
                <tr key={idx} className="group hover:bg-white/5 transition-colors">
                  <td className="py-6 px-6 text-gray-300 font-medium group-hover:text-white transition-colors">{row.feature}</td>
                  <td className="py-6 px-6 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors">
                    <div className="flex items-center text-cyan-400 font-bold">
                      <Check className="w-6 h-6 mr-2" /> Supported
                    </div>
                  </td>
                  <td className="py-6 px-6 text-gray-500">
                    <div className="flex items-center">
                      <X className="w-6 h-6 mr-2" /> No
                    </div>
                  </td>
                  <td className="py-6 px-6 text-gray-500">
                     <div className="flex items-center">
                        {row.others2 ? (
                           <span className="flex items-center text-yellow-500"><Check className="w-5 h-5 mr-2"/> Basic</span>
                        ) : (
                           <span className="flex items-center"><X className="w-6 h-6 mr-2"/> No</span>
                        )}
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;