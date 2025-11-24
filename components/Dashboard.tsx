import React, { useEffect, useState } from 'react';
import { SectionId } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { time: '10:00', battery: 85, usage: 12 },
  { time: '10:30', battery: 78, usage: 15 },
  { time: '11:00', battery: 70, usage: 18 },
  { time: '11:30', battery: 65, usage: 14 },
  { time: '12:00', battery: 55, usage: 22 }, // Uphill segment simulation
  { time: '12:30', battery: 50, usage: 16 },
  { time: '13:00', battery: 85, usage: 0 },   // Charged
];

const Dashboard: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id={SectionId.Dashboard} className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Real-Time Trip Dashboard</h2>
          <p className="text-gray-400">Monitor your vehicle's health, efficiency, and charging status in real-time.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
           {/* Stat Cards - Distinct Colors */}
           <div className="bg-dark-950 p-6 rounded-xl border-t-4 border-t-cyan-500 border-x border-b border-white/5 shadow-lg">
             <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Current Range</h4>
             <div className="mt-3 flex items-baseline">
               <span className="text-4xl font-bold text-white">380</span>
               <span className="ml-2 text-sm text-cyan-400">km</span>
             </div>
             <div className="mt-4 w-full bg-gray-800 rounded-full h-2">
               <div className="bg-gradient-to-r from-cyan-600 to-cyan-400 h-2 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: '75%' }}></div>
             </div>
           </div>

           <div className="bg-dark-950 p-6 rounded-xl border-t-4 border-t-emerald-500 border-x border-b border-white/5 shadow-lg">
             <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Avg. Efficiency</h4>
             <div className="mt-3 flex items-baseline">
               <span className="text-4xl font-bold text-white">145</span>
               <span className="ml-2 text-sm text-emerald-400">Wh/km</span>
             </div>
             <div className="mt-2 text-sm text-emerald-400 flex items-center bg-emerald-500/10 py-1 px-2 rounded w-fit">
                <span className="mr-1 font-bold">↑</span> 4% better than predicted
             </div>
           </div>

           <div className="bg-dark-950 p-6 rounded-xl border-t-4 border-t-fuchsia-500 border-x border-b border-white/5 shadow-lg">
             <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Money Saved</h4>
             <div className="mt-3 flex items-baseline">
               <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-amber-400">₹5,400</span>
               <span className="ml-2 text-sm text-gray-400">this month</span>
             </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Battery Chart - Cyan Gradient */}
          <div className="bg-dark-950 p-6 rounded-xl border border-white/10 h-80 shadow-xl">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center"><span className="w-2 h-2 rounded-full bg-cyan-500 mr-2"></span> Battery Discharge Profile</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorBattery" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                  itemStyle={{ color: '#22d3ee' }}
                />
                <Area type="monotone" dataKey="battery" stroke="#22d3ee" fillOpacity={1} fill="url(#colorBattery)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Energy Usage Chart - Fuchsia Line */}
          <div className="bg-dark-950 p-6 rounded-xl border border-white/10 h-80 shadow-xl">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center"><span className="w-2 h-2 rounded-full bg-fuchsia-500 mr-2"></span> Energy Consumption (kWh)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                   itemStyle={{ color: '#e879f9' }}
                />
                <Line type="monotone" dataKey="usage" stroke="#e879f9" strokeWidth={3} dot={{ r: 4, fill: '#e879f9', strokeWidth: 0 }} activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;