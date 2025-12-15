import React, { useState, useEffect } from 'react';
import { 
  Wifi, Battery, Sun, Wind, Activity, 
  RotateCw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight,
  Power, Settings, RefreshCw
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SensorData } from '../types';

export const Dashboard: React.FC = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [mode, setMode] = useState<'AUTO' | 'MANUAL'>('AUTO');
  const [historyData, setHistoryData] = useState<any[]>([]);
  
  // Simulated State
  const [data, setData] = useState<SensorData>({
    ldr: { tl: 850, tr: 845, bl: 860, br: 855 },
    power: { voltage: 24.5, current: 8.2, watts: 200.9 },
    position: { azimuth: 135, elevation: 45 },
    motors: { horizontal: 'IDLE', vertical: 'IDLE' }
  });

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        // Add random noise to simulate sensor jitter
        const noise = () => Math.floor(Math.random() * 10) - 5;
        
        // Simulate sun movement effect on LDRs
        const newLdr = {
          tl: Math.min(1023, Math.max(0, prev.ldr.tl + noise())),
          tr: Math.min(1023, Math.max(0, prev.ldr.tr + noise())),
          bl: Math.min(1023, Math.max(0, prev.ldr.bl + noise())),
          br: Math.min(1023, Math.max(0, prev.ldr.br + noise())),
        };

        // Determine Motor State based on LDR logic (simplified)
        let hMotor: 'IDLE' | 'CW' | 'CCW' = 'IDLE';
        const avgLeft = (newLdr.tl + newLdr.bl) / 2;
        const avgRight = (newLdr.tr + newLdr.br) / 2;
        if (Math.abs(avgLeft - avgRight) > 20) {
            hMotor = avgLeft > avgRight ? 'CCW' : 'CW';
        }

        // Power fluctuations
        const voltage = 24 + (Math.random() * 0.5);
        const current = 8 + (Math.random() * 0.5);
        
        return {
          ldr: newLdr,
          power: {
            voltage,
            current,
            watts: voltage * current
          },
          position: {
            azimuth: prev.position.azimuth + (hMotor === 'CW' ? 0.1 : hMotor === 'CCW' ? -0.1 : 0),
            elevation: prev.position.elevation
          },
          motors: {
            horizontal: hMotor,
            vertical: 'IDLE'
          }
        };
      });

      // Update Chart History
      setHistoryData(prev => {
        const newData = [...prev, {
          time: new Date().toLocaleTimeString(),
          watts: data.power.watts
        }];
        if (newData.length > 20) newData.shift();
        return newData;
      });

    }, 1000);

    return () => clearInterval(interval);
  }, [data.power.watts]);

  return (
    <div className="pt-24 pb-12 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Top Status Bar */}
        <div className="bg-slate-900 text-white p-4 rounded-t-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Activity className="text-amber-500" /> HelioTrack IoT Console
            </h1>
            <span className={`px-2 py-0.5 rounded text-xs font-bold ${isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {isConnected ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Wifi size={16} className={isConnected ? "text-green-400" : "text-slate-600"} /> 
              <span>ESP32-Gateway</span>
            </div>
            <div className="flex items-center gap-2">
              <Battery size={16} className="text-amber-400" /> 
              <span>100% Battery</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind size={16} /> 
              <span>3.2 mph</span>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6">
            
            {/* LDR Sensor Array Visualizer */}
            <div className="md:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <Sun size={20} className="text-amber-500"/> Sensor Array (LDR)
                    </h3>
                    <span className="text-xs font-mono text-slate-400">ADC VALUES (0-1023)</span>
                </div>
                
                <div className="relative w-full aspect-square bg-slate-100 rounded-full border-4 border-slate-200 overflow-hidden flex flex-wrap">
                    {/* Crosshair */}
                    <div className="absolute inset-0 z-10 opacity-20 pointer-events-none">
                        <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-900"></div>
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-900"></div>
                    </div>

                    {/* TL */}
                    <div className="w-1/2 h-1/2 border-r border-b border-white flex items-center justify-center transition-colors duration-500"
                        style={{ backgroundColor: `rgba(245, 158, 11, ${data.ldr.tl / 1023})` }}>
                        <span className="font-mono font-bold text-slate-900 bg-white/80 px-2 rounded backdrop-blur-sm">{data.ldr.tl}</span>
                    </div>
                    {/* TR */}
                    <div className="w-1/2 h-1/2 border-b border-white flex items-center justify-center transition-colors duration-500"
                         style={{ backgroundColor: `rgba(245, 158, 11, ${data.ldr.tr / 1023})` }}>
                        <span className="font-mono font-bold text-slate-900 bg-white/80 px-2 rounded backdrop-blur-sm">{data.ldr.tr}</span>
                    </div>
                    {/* BL */}
                    <div className="w-1/2 h-1/2 border-r border-white flex items-center justify-center transition-colors duration-500"
                         style={{ backgroundColor: `rgba(245, 158, 11, ${data.ldr.bl / 1023})` }}>
                        <span className="font-mono font-bold text-slate-900 bg-white/80 px-2 rounded backdrop-blur-sm">{data.ldr.bl}</span>
                    </div>
                    {/* BR */}
                    <div className="w-1/2 h-1/2 flex items-center justify-center transition-colors duration-500"
                         style={{ backgroundColor: `rgba(245, 158, 11, ${data.ldr.br / 1023})` }}>
                        <span className="font-mono font-bold text-slate-900 bg-white/80 px-2 rounded backdrop-blur-sm">{data.ldr.br}</span>
                    </div>
                </div>
                <p className="text-xs text-center mt-4 text-slate-500">
                    Intensity difference drives motor actuation.
                </p>
            </div>

            {/* Main Metrics & Controls */}
            <div className="md:col-span-8 flex flex-col gap-6">
                
                {/* Power Stats Row */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-xs text-slate-500 font-semibold mb-1">OUTPUT POWER</p>
                        <p className="text-2xl font-bold text-slate-900">{data.power.watts.toFixed(1)} <span className="text-sm font-normal text-slate-400">W</span></p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-xs text-slate-500 font-semibold mb-1">VOLTAGE</p>
                        <p className="text-2xl font-bold text-slate-900">{data.power.voltage.toFixed(1)} <span className="text-sm font-normal text-slate-400">V</span></p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-xs text-slate-500 font-semibold mb-1">CURRENT</p>
                        <p className="text-2xl font-bold text-slate-900">{data.power.current.toFixed(1)} <span className="text-sm font-normal text-slate-400">A</span></p>
                    </div>
                </div>

                {/* Real-time Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex-1 min-h-[300px]">
                    <h3 className="font-bold text-slate-700 mb-4">Generation History (Watts)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                            <defs>
                                <linearGradient id="colorWatts" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                            <XAxis dataKey="time" hide />
                            <YAxis domain={['auto', 'auto']} tick={{fontSize: 12, fill: '#94a3b8'}} />
                            <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none', color: '#fff', borderRadius: '8px'}}/>
                            <Area type="monotone" dataKey="watts" stroke="#f59e0b" fillOpacity={1} fill="url(#colorWatts)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Motor Controls */}
                <div className="grid md:grid-cols-2 gap-4">
                     <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold flex items-center gap-2"><RotateCw size={18} /> Tracking Logic</h3>
                            <button 
                                onClick={() => setMode(m => m === 'AUTO' ? 'MANUAL' : 'AUTO')}
                                className={`text-xs px-3 py-1 rounded-full border ${mode === 'AUTO' ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-500 text-slate-400'}`}
                            >
                                {mode} MODE
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Azimuth Angle</span>
                                <span className="font-mono">{data.position.azimuth.toFixed(1)}°</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Elevation Angle</span>
                                <span className="font-mono">{data.position.elevation.toFixed(1)}°</span>
                            </div>
                            <div className="h-px bg-slate-700 my-2"></div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Horizontal Motor</span>
                                <span className={`font-bold ${data.motors.horizontal !== 'IDLE' ? 'text-green-400' : 'text-slate-500'}`}>
                                    {data.motors.horizontal}
                                </span>
                            </div>
                        </div>
                     </div>

                     <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center items-center">
                        <p className="text-slate-500 text-sm mb-4">MANUAL OVERRIDE</p>
                        <div className="grid grid-cols-3 gap-2">
                            <div></div>
                            <button className={`p-3 rounded-lg border border-slate-200 hover:bg-slate-100 ${mode === 'AUTO' ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <ArrowUp size={20} />
                            </button>
                            <div></div>
                            <button className={`p-3 rounded-lg border border-slate-200 hover:bg-slate-100 ${mode === 'AUTO' ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <ArrowLeft size={20} />
                            </button>
                            <button className={`p-3 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100`}>
                                <Settings size={20} />
                            </button>
                            <button className={`p-3 rounded-lg border border-slate-200 hover:bg-slate-100 ${mode === 'AUTO' ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <ArrowRight size={20} />
                            </button>
                            <div></div>
                            <button className={`p-3 rounded-lg border border-slate-200 hover:bg-slate-100 ${mode === 'AUTO' ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <ArrowDown size={20} />
                            </button>
                            <div></div>
                        </div>
                     </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};