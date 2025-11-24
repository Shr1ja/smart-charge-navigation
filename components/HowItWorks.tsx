import React from 'react';
import { MousePointerClick, Cpu, Map as MapIcon, Flag } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    { icon: MousePointerClick, title: "Input Journey", desc: "Enter your origin, destination, and vehicle model.", color: "text-cyan-400", border: "border-cyan-500", shadow: "shadow-cyan-400/30" },
    { icon: Cpu, title: "AI Analysis", desc: "Our engine analyzes traffic, weather, and grid load.", color: "text-violet-400", border: "border-violet-500", shadow: "shadow-violet-400/30" },
    { icon: MapIcon, title: "Route Generation", desc: "Receive an optimized path with strategic charging stops.", color: "text-fuchsia-400", border: "border-fuchsia-500", shadow: "shadow-fuchsia-400/30" },
    { icon: Flag, title: "Drive & Save", desc: "Follow the route, save money, and reduce carbon footprint.", color: "text-emerald-400", border: "border-emerald-500", shadow: "shadow-emerald-400/30" }
  ];

  return (
    <section className="py-24 bg-dark-950 relative overflow-hidden">
       {/* Background subtle mesh */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
             <p className="text-gray-400 text-lg">Simplified logic for complex optimization.</p>
          </div>
          
          <div className="relative">
             {/* Connecting Line (Desktop) - Gradient */}
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-emerald-500 -translate-y-1/2 z-0 opacity-30"></div>
             
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {steps.map((step, idx) => (
                   <div key={idx} className="bg-dark-900 p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
                      <div className={`w-20 h-20 rounded-full bg-dark-950 border-2 ${step.border} flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,0,0,0)] group-hover:${step.shadow} transition-shadow duration-300`}>
                         <step.icon className={`w-8 h-8 ${step.color}`} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                   </div>
                ))}
             </div>
          </div>
       </div>
    </section>
  );
};

export default HowItWorks;