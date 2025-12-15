import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, Sun, Calculator as CalculatorIcon } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [monthlyBill, setMonthlyBill] = useState<number>(250);
  const [sunHours, setSunHours] = useState<number>(5); // Avg peak sun hours
  
  // Logic
  // Assuming $0.16 per kWh average
  const kwhRate = 0.16;
  const monthlyKwh = monthlyBill / kwhRate;
  
  // Static Efficiency Factor vs Tracking
  // Static roughly produces sunHours * systemSize
  // Tracking produces sunHours * systemSize * 1.45
  
  // To offset bill, user needs system size X
  // System Size Needed (Static) = (monthlyKwh / 30) / (sunHours * 0.75 derating)
  const systemSize = (monthlyKwh / 30) / (sunHours * 0.75);
  
  // Annual Production
  const annualProdStatic = systemSize * sunHours * 365 * 0.75; // kWh
  const annualProdTracking = annualProdStatic * 1.45; // 45% more
  
  // Annual Value
  const valStatic = annualProdStatic * kwhRate;
  const valTracking = annualProdTracking * kwhRate;
  const extraSavings = valTracking - valStatic;
  
  // 25 Year Savings
  const lifetimeSavings = extraSavings * 25;

  const data = [
    { name: 'Fixed Mount', value: valStatic, color: '#94a3b8' },
    { name: 'Smart Tracking', value: valTracking, color: '#f59e0b' },
  ];

  return (
    <section id="calculator" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Calculate My Guaranteed Savings in 60 Seconds
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how much extra value HelioTrack unlocks from the same sunlight.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          {/* Controls */}
          <div className="p-8 md:p-12 space-y-8">
            <div>
              <label className="block text-slate-700 font-semibold mb-2 flex items-center gap-2">
                <DollarSign size={20} className="text-amber-500"/> Average Monthly Electric Bill
              </label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="50" 
                  max="1000" 
                  step="10" 
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <span className="font-bold text-xl w-24 text-right">${monthlyBill}</span>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-2 flex items-center gap-2">
                <Sun size={20} className="text-amber-500"/> Daily Peak Sun Hours
              </label>
              <p className="text-xs text-slate-500 mb-3">Adjust based on your region (e.g., AZ = 6, NY = 4)</p>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="3" 
                  max="8" 
                  step="0.5" 
                  value={sunHours}
                  onChange={(e) => setSunHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <span className="font-bold text-xl w-24 text-right">{sunHours}h</span>
              </div>
            </div>

            <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 mt-8">
              <h4 className="font-semibold text-slate-800 mb-2">Estimated System Size Needed</h4>
              <p className="text-3xl font-bold text-amber-600">{systemSize.toFixed(1)} kW</p>
              <p className="text-sm text-slate-600 mt-2">
                With static panels, you'd need a larger system to match our output.
              </p>
            </div>
          </div>

          {/* Results Visual */}
          <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col justify-center">
            <h3 className="text-xl font-semibold mb-6 text-slate-300">Annual Energy Value Generated</h3>
            
            <div className="h-64 w-full mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={100} tick={{fill: '#e2e8f0', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    formatter={(value: number) => [`$${Math.round(value).toLocaleString()}`, 'Value']}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={40}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="border-t border-slate-700 pt-6">
              <div className="flex justify-between items-end mb-2">
                <span className="text-slate-400">Extra Value over 25 Years</span>
                <span className="text-3xl md:text-4xl font-bold text-green-400">
                  +${Math.round(lifetimeSavings).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-slate-500 text-right">
                *Compared to fixed rooftop solar based on current inputs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};