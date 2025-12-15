import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Advantages: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50" id="advantages">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="absolute -inset-4 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
            <img 
              src="https://images.unsplash.com/photo-1594818379496-da1e345b0ded?q=80&w=800&auto=format&fit=crop" 
              alt="High Tech Solar Panel Detail" 
              className="relative rounded-3xl shadow-2xl z-10 w-full object-cover h-[500px]"
            />
            {/* Float Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ArrowRight size={24} className="-rotate-45" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">ROI Speed</p>
                  <p className="text-xl font-bold text-slate-900">2.5x Faster</p>
                </div>
              </div>
              <p className="text-xs text-slate-400">Than standard fixed mounts</p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Maximize Financial Return with <span className="text-amber-600">Smart Tech</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Why settle for panels that only work at peak efficiency for 2 hours a day? Our technology ensures you're generating maximum power from sunrise to sunset.
            </p>

            <div className="space-y-6">
              
              <div className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Drastically Reduced Costs</h3>
                  <p className="text-slate-600 mt-2">
                    Proprietary Low-Cost Actuators & LDR-Based Sensors drastically reduce the cost of traditional tracking systems. The result is a guaranteed faster Return on Investment (ROI) than fixed panels.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Affordable for Residential</h3>
                  <p className="text-slate-600 mt-2">
                    Until now, trackers were for industrial solar farms. HelioTrack brings this industrial-grade efficiency to your home roof without the industrial price tag.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Plug & Play Simplicity</h3>
                  <p className="text-slate-600 mt-2">
                    Our pre-assembled LDR modules clip onto standard racking. No complex calibration or GPS programming required.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};