import React from 'react';
import { SectionId } from '../types';
import { Rocket, Mail, Github, Twitter } from 'lucide-react';

const ContactFooter: React.FC = () => {
  return (
    <div className="bg-dark-950">
      {/* Future Enhancements */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center justify-center mb-10">
              <div className="p-3 bg-electric-500/20 rounded-full mr-4">
                 <Rocket className="w-8 h-8 text-electric-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">Future Enhancements</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">V2G Integration</h3>
                <p className="text-gray-400">Vehicle-to-Grid support to sell energy back during peak hours.</p>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Social Gamification</h3>
                <p className="text-gray-400">Earn eco-points and compete on efficiency leaderboards.</p>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">Autonomous Charging</h3>
                <p className="text-gray-400">API integration for self-driving capabilities to navigate to chargers.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Contact */}
      <section id={SectionId.Contact} className="py-24">
         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Get In Touch</h2>
            <p className="text-gray-400 mb-12">
              Interested in Smart Charge Navigator? We are looking for partners and beta testers.
            </p>
            
            <form className="space-y-6 text-left bg-white/5 p-8 rounded-2xl border border-white/10">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                <input type="email" id="email" className="mt-1 block w-full px-4 py-3 bg-dark-900 border border-gray-700 rounded-lg text-white focus:ring-electric-500 focus:border-electric-500" placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" rows={4} className="mt-1 block w-full px-4 py-3 bg-dark-900 border border-gray-700 rounded-lg text-white focus:ring-electric-500 focus:border-electric-500" placeholder="Tell us what you think..."></textarea>
              </div>
              <button type="button" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-dark-900 bg-electric-400 hover:bg-electric-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-electric-500 font-bold">
                Send Message
              </button>
            </form>
         </div>
      </section>

      <footer className="bg-dark-900 py-12 border-t border-white/10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
               <span className="text-xl font-bold text-white">Smart Charge Nav</span>
               <p className="text-sm text-gray-500 mt-1">© 2024 Smart Charge Navigator. All rights reserved.</p>
            </div>
            <div className="flex space-x-6">
               <a href="#" className="text-gray-400 hover:text-white"><Github className="w-6 h-6"/></a>
               <a href="#" className="text-gray-400 hover:text-white"><Twitter className="w-6 h-6"/></a>
               <a href="#" className="text-gray-400 hover:text-white"><Mail className="w-6 h-6"/></a>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default ContactFooter;
