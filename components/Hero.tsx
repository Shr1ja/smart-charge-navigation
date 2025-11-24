import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { SectionId } from '../types';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.Home} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-dark-800 via-dark-950 to-black opacity-90"></div>
        {/* Animated Blobs - More Colorful */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/20 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 hover:bg-white/10 transition-colors cursor-default shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full p-1 mr-2">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm text-cyan-100 uppercase tracking-wider font-bold">AI-Powered EV Logistics</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            <span className="text-white">Smart Charge</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 animate-pulse-slow">
              Navigator
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300 mb-10 leading-relaxed">
            Optimising your EV journey with predictive AI, dynamic cost analysis, and energy-efficient routing. 
            <span className="text-cyan-400 block mt-2 font-medium">Say goodbye to range anxiety.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button 
              onClick={() => document.getElementById(SectionId.Routing)?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-transparent rounded-lg hover:scale-105 focus:outline-none"
            >
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500 via-violet-600 to-fuchsia-500 opacity-80 group-hover:opacity-100 blur transition-opacity duration-200"></div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500 via-violet-600 to-fuchsia-500 opacity-100"></div>
              <span className="relative flex items-center">
                Plan Your Trip
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button 
               onClick={() => document.getElementById(SectionId.About)?.scrollIntoView({ behavior: 'smooth' })}
               className="inline-flex items-center justify-center px-8 py-4 border border-white/10 text-base font-medium rounded-lg text-white bg-white/5 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Illustration Placeholder using CSS/SVG shapes */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 relative max-w-5xl mx-auto rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-dark-900/50 backdrop-blur-xl group"
        >
          {/* Glow effect behind container */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 opacity-30 blur-lg group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="aspect-[16/9] w-full relative bg-gradient-to-br from-dark-900 to-dark-800 flex items-center justify-center z-10">
            {/* Abstract Map Visualization */}
             <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
             <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {/* Animated Map Path */}
                <svg viewBox="0 0 800 450" className="w-full h-full drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                   <defs>
                     <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                       <stop offset="0%" stopColor="#06b6d4" />
                       <stop offset="50%" stopColor="#d946ef" />
                       <stop offset="100%" stopColor="#f59e0b" />
                     </linearGradient>
                   </defs>
                   <path d="M100,350 Q250,300 400,225 T700,100" fill="none" stroke="url(#pathGradient)" strokeWidth="6" strokeLinecap="round" className="animate-[dash_3s_linear_infinite]" strokeDasharray="20 20" />
                   
                   {/* Nodes */}
                   <circle cx="100" cy="350" r="10" fill="#06b6d4" className="animate-pulse" />
                   <circle cx="400" cy="225" r="10" fill="#d946ef" className="animate-pulse delay-75" />
                   <circle cx="700" cy="100" r="10" fill="#f59e0b" className="animate-pulse delay-150" />
                   
                   {/* Floating Cards */}
                   <foreignObject x="420" y="160" width="180" height="100">
                      <div className="bg-dark-800/90 p-4 rounded-xl border border-fuchsia-500/50 text-xs text-white shadow-[0_0_20px_rgba(217,70,239,0.2)] backdrop-blur-md">
                        <div className="flex items-center justify-between mb-2">
                           <span className="font-bold text-fuchsia-400">Smart Stop</span>
                           <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-gray-300"><span>Wait:</span> <span className="text-white font-mono">0m</span></div>
                          <div className="flex justify-between text-gray-300"><span>Cost:</span> <span className="text-emerald-400 font-mono">₹15/kWh</span></div>
                        </div>
                      </div>
                   </foreignObject>
                </svg>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;