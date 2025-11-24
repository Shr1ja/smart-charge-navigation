import React, { useState } from 'react';
import { Menu, X, BatteryCharging } from 'lucide-react';
import { SectionId } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-dark-950/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo(SectionId.Home)}>
            <div className="bg-gradient-to-br from-cyan-400 to-fuchsia-500 p-1.5 rounded-lg mr-2 shadow-[0_0_15px_rgba(232,121,249,0.5)]">
               <BatteryCharging className="h-6 w-6 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">
              Smart Charge Nav
            </span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {[
                { id: SectionId.About, label: 'About' },
                { id: SectionId.Predictions, label: 'AI Features' },
                { id: SectionId.Dashboard, label: 'Dashboard' },
                { id: SectionId.Comparison, label: 'Compare' },
                { id: SectionId.Contact, label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-gray-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-900 border-b border-white/10 animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             {[
                { id: SectionId.About, label: 'About' },
                { id: SectionId.Predictions, label: 'Features' },
                { id: SectionId.Dashboard, label: 'Dashboard' },
                { id: SectionId.Comparison, label: 'Compare' },
                { id: SectionId.Contact, label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-gray-300 hover:text-white hover:bg-white/5 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  {item.label}
                </button>
              ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;