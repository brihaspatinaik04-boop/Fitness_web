import React, { useState } from 'react';
import { Droplet, Plus, Minus, Bell, Settings, Calendar, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Hydration = ({ navigate, waterCount, setWaterCount, isLoggedIn }) => {
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [interval, setInterval] = useState('1h');

  const weeklyData = [
    { day: 'Mon', glasses: 7 },
    { day: 'Tue', glasses: 8 },
    { day: 'Wed', glasses: 6 },
    { day: 'Thu', glasses: 5 },
    { day: 'Fri', glasses: 9 },
    { day: 'Sat', glasses: 4 },
    { day: 'Sun', glasses: waterCount },
  ];

  const getWaterColor = (count) => {
    if (count <= 2) return '#FF4B4B'; // Red
    if (count <= 5) return '#FFB800'; // Orange
    return '#3B82F6'; // Blue
  };

  const percentage = Math.min((waterCount / 8) * 100, 100);
  const waterColor = getWaterColor(waterCount);

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Hydration Tracker</h1>
          <p className="text-[#9CA3AF]">Stay fluid, stay performing.</p>
        </div>
        <div className="flex items-center gap-3 glass px-6 py-3 rounded-2xl border-[#3B82F6]/20">
          <Droplet className="text-[#3B82F6]" size={20} />
          <span className="text-sm font-bold uppercase">Daily Goal: 8 Glasses</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Animated Bottle Section */}
        <div className="flex flex-col items-center">
          <div className="relative w-48 h-80 mb-10">
            {/* Bottle SVG */}
            <svg viewBox="0 0 100 200" className="w-full h-full drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]">
              <defs>
                <clipPath id="bottleClip">
                  <path d="M20,10 L80,10 Q90,10 90,20 L90,180 Q90,190 80,190 L20,190 Q10,190 10,180 L10,20 Q10,10 20,10 Z" />
                </clipPath>
              </defs>
              {/* Bottle Outline */}
              <path 
                d="M20,5 L80,5 Q95,5 95,20 L95,185 Q95,195 85,195 L15,195 Q5,195 5,185 L5,20 Q5,5 20,5 Z" 
                fill="none" 
                stroke="#2E2E2E" 
                strokeWidth="2" 
              />
              {/* Water Fill */}
              <rect 
                x="0" 
                y={200 - (percentage * 2)} 
                width="100" 
                height="200" 
                fill={waterColor} 
                clipPath="url(#bottleClip)"
                className="transition-all duration-1000 ease-in-out"
              />
              {/* Bottle Cap */}
              <rect x="35" y="0" width="30" height="8" rx="2" fill="#2E2E2E" />
            </svg>

            {/* Float Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-5xl font-black text-white mix-blend-difference">{waterCount}</div>
              <div className="text-[10px] font-black text-white/50 uppercase mix-blend-difference">Glasses</div>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button 
              onClick={() => setWaterCount(Math.max(0, waterCount - 1))}
              className="w-16 h-16 rounded-full glass flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#FF4B4B] transition-all"
            >
              <Minus size={24} />
            </button>
            <div className="text-center">
              <div className="text-sm font-black uppercase text-[#9CA3AF] mb-1">Target</div>
              <div className="text-2xl font-black">{(waterCount * 250) / 1000}L <span className="text-xs text-[#9CA3AF]">/ 2.5L</span></div>
            </div>
            <button 
              onClick={() => setWaterCount(Math.min(12, waterCount + 1))}
              className="w-16 h-16 rounded-full glass flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#00FF87] transition-all"
            >
              <Plus size={24} />
            </button>
          </div>
        </div>

        {/* Info & Settings Section */}
        <div className="flex flex-col gap-8">
          <div className="glass p-8 rounded-[40px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold uppercase flex items-center gap-2">
                <Calendar size={18} className="text-[#3B82F6]" /> Weekly intake
              </h3>
              <div className="text-[10px] font-black text-[#9CA3AF] uppercase">Last 7 Days</div>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" hide />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2E2E2E', borderRadius: '12px' }}
                  />
                  <Bar dataKey="glasses" radius={[4, 4, 0, 0]}>
                    {weeklyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.glasses >= 8 ? '#00FF87' : '#3B82F6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between mt-4">
              {weeklyData.map(d => (
                <div key={d.day} className="text-[10px] font-bold text-[#9CA3AF] uppercase">{d.day}</div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-[40px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-bold uppercase flex items-center gap-2">
                <Bell size={18} className="text-[#FFB800]" /> Reminders
              </h3>
              <button 
                onClick={() => setRemindersEnabled(!remindersEnabled)}
                className={`w-12 h-6 rounded-full relative transition-all ${remindersEnabled ? 'bg-[#00FF87]' : 'bg-[#2E2E2E]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${remindersEnabled ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            
            <div className={`flex flex-col gap-6 transition-all ${remindersEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest">Notification Interval</label>
                <div className="flex gap-2">
                  {['30m', '1h', '2h', '3h'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setInterval(t)}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${interval === t ? 'bg-[#FFB800]/10 border-[#FFB800] text-[#FFB800]' : 'bg-[#0D0D0D] border-[#2E2E2E] text-[#9CA3AF]'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#0D0D0D] rounded-2xl border border-[#2E2E2E] flex items-start gap-3">
                <Info size={16} className="text-[#3B82F6] shrink-0 mt-0.5" />
                <p className="text-[10px] text-[#9CA3AF] leading-relaxed">
                  Hydration reminders are sent via push notifications. Ensure FitForge has permission to notify you by checking your browser settings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hydration;
