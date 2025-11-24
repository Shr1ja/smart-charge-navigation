import React from 'react';
import { SectionId } from '../types';
import { Map, Zap, TrendingUp, Clock, DollarSign, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  colorClass: string; // tailwind classes for color
  iconColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, colorClass, iconColor }) => (
  <div className={`group relative p-6 rounded-2xl bg-dark-900 border border-white/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden`}>
    {/* Gradient Border Overlay on Hover */}
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-2 ${colorClass.replace('bg-', 'border-')} rounded-2xl pointer-events-none`}></div>
    {/* Background Glow */}
    <div className={`absolute -right-10 -top-10 w-32 h-32 ${colorClass} opacity-0 group-hover:opacity-20 blur-3xl transition-all duration-500 rounded-full`}></div>
    
    <div className={`relative w-14 h-14 rounded-xl ${colorClass} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,0,0,0.1)]`}>
      <Icon className={`w-7 h-7 ${iconColor}`} />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <>
      <section id={SectionId.About} className="py-24 bg-dark-950 relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Reinventing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400">EV Experience</span></h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Smart Charge Navigator isn't just a map. It's an intelligent co-pilot that understands your vehicle, the grid, and your preferences.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Map} 
                title="Multi-Criteria Optimization" 
                description="Routes are calculated using a weighted matrix of distance, energy efficiency, charger availability, and scenic value."
                colorClass="bg-cyan-500"
                iconColor="text-cyan-400"
              />
              <FeatureCard 
                icon={Zap} 
                title="Energy Efficiency Routing" 
                description="Our algorithms account for elevation (e.g., Ghats), Indian traffic density, and weather to predict battery usage with 98% accuracy."
                colorClass="bg-emerald-500"
                iconColor="text-emerald-400"
              />
              <FeatureCard 
                icon={ShieldCheck} 
                title="Zero Range Anxiety" 
                description="Dynamic rerouting ensures you never drop below your safety buffer, adjusting automatically if chargers are busy."
                colorClass="bg-fuchsia-500"
                iconColor="text-fuchsia-400"
              />
            </div>
         </div>
      </section>

      <section id={SectionId.Predictions} className="py-24 bg-dark-900 relative overflow-hidden">
        {/* Diagonal Divider */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-violet-900/20 via-dark-900 to-dark-900 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
             >
                <div className="inline-block px-3 py-1 mb-4 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-400 text-sm font-semibold tracking-wide shadow-[0_0_10px_rgba(232,121,249,0.2)]">
                  Advanced Analytics
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Smart Charging <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Predictions</span>
                </h2>
                <p className="text-gray-400 mb-8 text-lg leading-relaxed">
                  Using advanced machine learning models (via Gemini & proprietary algorithms), we predict charging station occupancy hours in advance.
                </p>
                <div className="space-y-6">
                  {[
                    { icon: Clock, text: "Predict wait times at specific stations before you arrive.", color: "text-cyan-400", bg: "bg-cyan-400/10" },
                    { icon: DollarSign, text: "Dynamic Charging Cost Optimization: Choose stops when rates are lowest.", color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    { icon: TrendingUp, text: "Historical trend analysis for peak-hour avoidance.", color: "text-fuchsia-400", bg: "bg-fuchsia-400/10" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className={`mt-1 mr-4 p-3 rounded-lg ${item.bg} border border-white/5`}>
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <p className="text-gray-300 mt-2">{item.text}</p>
                    </div>
                  ))}
                </div>
             </motion.div>
             
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="bg-dark-950 border border-white/10 rounded-2xl p-1 shadow-2xl relative group"
             >
               {/* Gradient Border wrapper */}
               <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-fuchsia-600 to-amber-600 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-sm"></div>
               
               <div className="relative bg-dark-900 rounded-xl p-8 overflow-hidden">
                  {/* Decorative elements simulating an AI analysis UI */}
                  <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                    </div>
                    <div className="text-xs font-mono text-cyan-400">AI_PREDICTION_MODULE_V2.5</div>
                  </div>
                  
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border-l-4 border-red-500">
                        <span className="text-gray-300">Station A (Fast)</span>
                        <span className="text-red-400 flex items-center"><Clock className="w-3 h-3 mr-1"/> 20min wait</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-emerald-500/10 rounded-lg border-l-4 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                        <div>
                          <span className="text-white font-bold block">Station B (Ultrafast)</span>
                          <span className="text-xs text-emerald-400">98% Match Score</span>
                        </div>
                        <div className="text-right">
                          <span className="block text-emerald-400 font-bold">Recommended</span>
                          <span className="text-xs text-gray-400">Wait: 0min | Cost: Low</span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border-l-4 border-gray-600">
                        <span className="text-gray-300">Station C (Level 2)</span>
                        <span className="text-gray-500">Too slow</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 border border-fuchsia-500/30 text-fuchsia-200 text-xs font-bold shadow-lg">
                      <Zap className="w-3 h-3 mr-1 text-amber-400 fill-amber-400" />
                      Auto-Optimized Stop Selected
                    </div>
                  </div>
               </div>
             </motion.div>
           </div>
        </div>
      </section>
    </>
  );
};

export default Features;