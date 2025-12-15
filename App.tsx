import React, { useState } from 'react';
import { Menu, X, Sun, ChevronRight, Activity } from 'lucide-react';
import { NAV_ITEMS } from './constants';
import { PageView } from './types';
import { HowItWorks } from './components/HowItWorks';
import { Advantages } from './components/Advantages';
import { Calculator } from './components/Calculator';
import { GeminiAssistant } from './components/GeminiAssistant';
import { Dashboard } from './components/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState<PageView>(PageView.HOME);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (view: PageView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentView) {
      case PageView.DASHBOARD:
        return <Dashboard />;
      case PageView.HOW_IT_WORKS:
        return <HowItWorks />;
      case PageView.ADVANTAGES:
        return <Advantages />;
      case PageView.CALCULATOR:
        return <Calculator />;
      case PageView.HOME:
      default:
        return (
          <>
            {/* Hero Section */}
            <header className="relative w-full h-screen min-h-[600px] bg-slate-900 overflow-hidden flex items-center">
              {/* Cinematic Background */}
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1920&auto=format&fit=crop" 
                  alt="Solar Panels moving" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
                <div className="max-w-4xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 mb-6 backdrop-blur-sm">
                    <Sun size={16} className="animate-spin-slow" />
                    <span className="text-sm font-semibold tracking-wide uppercase">The Power of Precision</span>
                  </div>
                  
                  <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                    Stop Wasting Up to <span className="text-amber-500">25%</span> of Your Solar Power.
                    <br />
                    <span className="text-3xl md:text-5xl text-slate-300 font-bold block mt-4">Upgrade to Smart Tracking.</span>
                  </h1>

                  <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
                    The only low-profile, affordable rooftop system engineered with intelligent sensors to automatically follow the sun, delivering Maximum Power and Faster ROI to your home.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => navigateTo(PageView.DASHBOARD)}
                      className="group bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                    >
                      <Activity size={20} />
                      Live Monitoring Dashboard
                    </button>
                    <button 
                      onClick={() => navigateTo(PageView.HOW_IT_WORKS)}
                      className="px-8 py-4 rounded-full text-lg font-bold text-white border border-slate-600 hover:bg-white/10 transition-colors backdrop-blur-sm"
                    >
                      How It Works
                    </button>
                  </div>
                </div>
              </div>
            </header>
            
            {/* Preview Sections */}
            <HowItWorks />
            <Advantages />
            <Calculator />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigateTo(PageView.HOME)}
          >
            <div className="w-10 h-10 bg-slate-900 text-amber-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Sun size={24} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Helio<span className="text-amber-500">Track</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => navigateTo(item.view)}
                className={`text-sm font-semibold transition-colors ${
                  currentView === item.view ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => navigateTo(PageView.CALCULATOR)}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-xl"
            >
              Calculate Savings
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl animate-fade-in-down">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => navigateTo(item.view)}
                className="text-left text-lg font-semibold text-slate-700 py-2"
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => navigateTo(PageView.CALCULATOR)}
              className="bg-amber-500 text-white w-full py-3 rounded-xl font-bold mt-2"
            >
              Calculate Savings
            </button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-0">
        {renderContent()}
      </main>

      {/* Footer */}
      {currentView !== PageView.DASHBOARD && (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Sun size={24} className="text-amber-500" />
                <span className="text-xl font-bold">HelioTrack</span>
              </div>
              <p className="max-w-sm mb-6">
                Empowering homes with intelligent, LDR-based solar tracking technology. Maximize your yield, minimize your payback period.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2">
                <li className="hover:text-amber-500 cursor-pointer transition-colors">How It Works</li>
                <li className="hover:text-amber-500 cursor-pointer transition-colors">Specifications</li>
                <li className="hover:text-amber-500 cursor-pointer transition-colors">LDR Technology</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li className="hover:text-amber-500 cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-amber-500 cursor-pointer transition-colors">Contact</li>
                <li className="hover:text-amber-500 cursor-pointer transition-colors">Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
            © {new Date().getFullYear()} HelioTrack Systems. All rights reserved.
          </div>
        </footer>
      )}

      <GeminiAssistant />
    </div>
  );
}

export default App;