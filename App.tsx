import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import TripPlanner from './components/TripPlanner';
import Dashboard from './components/Dashboard';
import Comparison from './components/Comparison';
import HowItWorks from './components/HowItWorks';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 selection:bg-electric-500/30 selection:text-electric-200">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <TripPlanner />
        <Dashboard />
        <Comparison />
        <ContactFooter />
      </main>
    </div>
  );
};

export default App;
