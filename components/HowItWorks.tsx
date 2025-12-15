import React from 'react';
import { Sun, Cpu, Move, Zap, ShieldCheck, TrendingUp, Eye } from 'lucide-react';
import { LDR_STEPS } from '../constants';

const IconMap: Record<string, React.ReactNode> = {
  Sun: <Eye size={32} />,
  Cpu: <Cpu size={32} />,
  Move: <Move size={32} />,
  Zap: <Zap size={32} />
};

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-amber-500 font-bold tracking-wider uppercase mb-3 text-sm">The Clarity & Technology</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Precision Tracking, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              Simple Intelligence.
            </span>
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our proprietary system is built on an elegant, low-cost intelligence system that moves your panels only when and where they need to go, maximizing energy capture without unnecessary complexity.
          </p>
        </div>

        {/* The LDR Advantage Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 mb-16 shadow-sm">
            <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="p-4 bg-amber-100 rounded-2xl text-amber-600 shrink-0">
                    <Sun size={40} />
                </div>
                <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">The LDR Advantage: Simple, Reliable Sensor Tracking</h4>
                    <p className="text-slate-600">
                        We use <span className="font-semibold text-slate-900">Light Dependent Resistor (LDR) Technology</span>—a proven, low-cost sensor system—to ensure your panels are always pointing directly at the most intense light source. Unlike complex GPS systems that require constant internet or calibration, LDRs simply "follow the light."
                    </p>
                </div>
            </div>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {LDR_STEPS.map((step) => (
            <div key={step.id} className="relative group">
                {/* Connector Line (Desktop) */}
                {step.id !== 4 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-200 -z-10" />
                )}
                
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="w-16 h-16 bg-slate-900 text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                        {IconMap[step.iconName]}
                    </div>
                    <div className="mb-2">
                        <span className="text-amber-600 font-bold text-sm tracking-wide">STEP 0{step.id}</span>
                        <h5 className="text-xl font-bold text-slate-900 mt-1">{step.title}</h5>
                    </div>
                    <h6 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">{step.subtitle}</h6>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        {step.description}
                    </p>
                </div>
            </div>
          ))}
        </div>

        {/* Additional Features: Durability & Safety */}
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <TrendingUp size={120} />
                </div>
                <div className="relative z-10">
                    <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        <TrendingUp className="text-amber-500"/> Cost-Effective Intelligence
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                        By using simple, reliable LDR sensors instead of complex GPS-only systems, we drastically reduce system costs and maintenance, making true rotary solar affordable for the residential market.
                    </p>
                </div>
            </div>

            <div className="bg-amber-500 text-white rounded-3xl p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <ShieldCheck size={120} />
                </div>
                <div className="relative z-10">
                    <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        <ShieldCheck className="text-slate-900"/> Wind Safety Mode
                    </h4>
                    <p className="text-white leading-relaxed">
                        Engineered with an automatic safety mode that uses embedded wind sensors to park the panels flat in high winds (above 40 mph), ensuring structural integrity during storms.
                    </p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};