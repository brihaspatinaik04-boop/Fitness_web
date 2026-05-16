import React, { useState } from 'react';
import { 
  Calendar, 
  Dumbbell, 
  Utensils, 
  Droplet, 
  ChevronDown, 
  TrendingUp, 
  ChevronRight,
  Clock,
  Zap,
  Trophy,
  History
} from 'lucide-react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine 
} from 'recharts';

const Activity = ({ navigate, waterCount }) => {
  const [activeTab, setActiveTab] = useState('workouts');
  const [dateRange, setDateRange] = useState('Last 7 Days');

  // Hardcoded Data
  const workoutHistory = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    date: new Date(Date.now() - i * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    name: ['Upper Body Strength', 'Leg Day Power', 'HIIT Fat Burn', 'Cardio Blast', 'Yoga & Mobility'][i % 5],
    duration: [45, 60, 30, 40, 50][i % 5],
    kcal: [320, 450, 400, 350, 200][i % 5],
    status: i % 7 === 0 ? 'Skipped' : 'Completed'
  }));

  const workoutStats = [
    { day: 'Mon', count: 1 },
    { day: 'Tue', count: 1 },
    { day: 'Wed', count: 0 },
    { day: 'Thu', count: 1 },
    { day: 'Fri', count: 2 },
    { day: 'Sat', count: 1 },
    { day: 'Sun', count: 1 },
  ];

  const nutritionHistory = [
    { date: 'May 08', kcal: 2200, target: 2000, p: 160, c: 210, f: 72 },
    { date: 'May 07', kcal: 1950, target: 2000, p: 145, c: 200, f: 65 },
    { date: 'May 06', kcal: 2100, target: 2000, p: 170, c: 220, f: 70 },
    { date: 'May 05', kcal: 1800, target: 2000, p: 130, c: 180, f: 60 },
    { date: 'May 04', kcal: 2300, target: 2000, p: 185, c: 250, f: 85 },
    { date: 'May 03', kcal: 1420, target: 2000, p: 100, c: 120, f: 45 },
    { date: 'May 02', kcal: 2050, target: 2000, p: 155, c: 205, f: 68 },
  ];

  const hydrationHistory = [
    { date: 'May 08', glasses: 8, goal: 8 },
    { date: 'May 07', glasses: 6, goal: 8 },
    { date: 'May 06', glasses: 9, goal: 8 },
    { date: 'May 05', glasses: 4, goal: 8 },
    { date: 'May 04', glasses: 8, goal: 8 },
    { date: 'May 03', glasses: 5, goal: 8 },
    { date: 'May 02', glasses: 3, goal: 8 },
  ];

  const renderWorkouts = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="glass p-8 rounded-[40px] border-[#A855F7]/10">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold uppercase flex items-center gap-2">
              <History className="text-[#A855F7]" size={20} /> Latest Sessions
            </h3>
          </div>
          <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {workoutHistory.map(entry => (
              <div key={entry.id} className="flex justify-between items-center p-5 rounded-2xl bg-[#1A1A1A]/40 border border-[#2E2E2E] group hover:border-[#A855F7]/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${entry.status === 'Completed' ? 'bg-[#00FF87]/10 text-[#00FF87]' : 'bg-[#FF4B4B]/10 text-[#FF4B4B]'}`}>
                    <Dumbbell size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{entry.name}</div>
                    <div className="text-[10px] text-[#9CA3AF] uppercase font-bold">{entry.date} · {entry.duration}m · {entry.kcal}kcal</div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${entry.status === 'Completed' ? 'bg-[#00FF87]/20 text-[#00FF87]' : 'bg-[#FF4B4B]/20 text-[#FF4B4B]'}`}>
                  {entry.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div className="glass p-8 rounded-[40px]">
          <h3 className="text-sm font-bold uppercase text-[#9CA3AF] mb-6">Weekly Volume</h3>
          <div className="h-40 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workoutStats}>
                <XAxis dataKey="day" hide />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} fill="#A855F7" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[8px] font-black text-[#9CA3AF] uppercase mb-8">
            {workoutStats.map(d => <span key={d.day}>{d.day}</span>)}
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#9CA3AF]">Current Streak</span>
              <span className="text-lg font-black text-[#00FF87]">7 Days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#9CA3AF]">Best Streak</span>
              <span className="text-lg font-black text-[#A855F7]">14 Days</span>
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl bg-gradient-to-br from-[#A855F7]/10 to-transparent">
          <Trophy className="text-[#A855F7] mb-4" size={32} />
          <h4 className="text-lg font-bold mb-2">PR CRUSHED!</h4>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">You've completed 5 sessions this week. You're in the top 5% of FitForge athletes!</p>
        </div>
      </div>
    </div>
  );

  const renderNutrition = () => (
    <div className="flex flex-col gap-8 animate-fade">
      <div className="glass p-10 rounded-[40px]">
        <h3 className="text-xl font-bold uppercase mb-10 flex items-center gap-2">
          <TrendingUp className="text-[#00FF87]" size={20} /> Calorie Trend
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={nutritionHistory}>
              <XAxis dataKey="date" stroke="#2E2E2E" fontSize={10} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2E2E2E', borderRadius: '12px' }} />
              <ReferenceLine y={2000} stroke="#FF4B4B" strokeDasharray="3 3" label={{ value: 'Target', position: 'right', fill: '#FF4B4B', fontSize: 10 }} />
              <Line type="stepAfter" dataKey="kcal" stroke="#00FF87" strokeWidth={3} dot={{ r: 4, fill: '#00FF87' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass p-8 rounded-[40px] overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest border-b border-[#2E2E2E]">
              <th className="pb-4">Date</th>
              <th className="pb-4">Consumed</th>
              <th className="pb-4">Target</th>
              <th className="pb-4">Macros (P/C/F)</th>
              <th className="pb-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {nutritionHistory.map((row, i) => (
              <tr key={i} className="border-b border-[#2E2E2E]/30 last:border-0">
                <td className="py-5 font-bold text-sm tracking-tight">{row.date}</td>
                <td className="py-5 font-black text-[#00FF87]">{row.kcal} <span className="text-[9px] text-[#9CA3AF] font-bold">kCal</span></td>
                <td className="py-5 text-sm text-[#9CA3AF]">{row.target}</td>
                <td className="py-5">
                  <div className="flex gap-2 text-[10px] font-bold">
                    <span className="text-[#00FF87]">{row.p}g</span>
                    <span className="text-[#3B82F6]">{row.c}g</span>
                    <span className="text-[#FFB800]">{row.f}g</span>
                  </div>
                </td>
                <td className="py-5 text-right">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${Math.abs(row.kcal - row.target) < 100 ? 'bg-[#00FF87]/20 text-[#00FF87]' : 'bg-[#FFB800]/20 text-[#FFB800]'}`}>
                    {Math.abs(row.kcal - row.target) < 100 ? 'On Track' : (row.kcal > row.target ? 'Over' : 'Under')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderHydration = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade">
      <div className="lg:col-span-2 glass p-8 rounded-[40px]">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest border-b border-[#2E2E2E]">
              <th className="pb-4">Date</th>
              <th className="pb-4">Glasses</th>
              <th className="pb-4">Goal</th>
              <th className="pb-4">% Metric</th>
              <th className="pb-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {hydrationHistory.map((row, i) => (
              <tr key={i} className="border-b border-[#2E2E2E]/30 last:border-0 hover:bg-[#1A1A1A]/20">
                <td className="py-5 font-bold text-sm">{row.date}</td>
                <td className="py-5 font-black text-[#3B82F6]">{row.glasses} <span className="text-[9px] text-[#9CA3AF] font-bold">GLS</span></td>
                <td className="py-5 text-sm text-[#9CA3AF]">{row.goal}</td>
                <td className="py-5">
                  <div className="w-24 h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-[#3B82F6]" style={{ width: `${(row.glasses/row.goal)*100}%` }}></div>
                  </div>
                </td>
                <td className="py-5 text-right">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${row.glasses >= row.goal ? 'bg-[#00FF87]/20 text-[#00FF87]' : (row.glasses >= 4 ? 'bg-[#FFB800]/20 text-[#FFB800]' : 'bg-[#FF4B4B]/20 text-[#FF4B4B]')}`}>
                    {row.glasses >= row.goal ? 'Goal Met' : (row.glasses >= 4 ? 'Partial' : 'Low')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex flex-col gap-8">
        <div className="glass p-10 rounded-[40px] text-center flex flex-col items-center">
          <div className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-6">Average Intake</div>
          <div className="w-32 h-32 rounded-full border-4 border-[#3B82F6]/20 flex items-center justify-center mb-6">
            <div className="text-4xl font-black text-[#3B82F6]">6.1</div>
          </div>
          <p className="text-xs text-[#9CA3AF] max-w-[150px]">glasses per day this week.</p>
        </div>
        
        <div className="h-40 glass rounded-[40px] overflow-hidden">
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hydrationHistory}>
              <Bar dataKey="glasses">
                {hydrationHistory.map((e, i) => (
                  <Cell key={i} fill={e.glasses >= 8 ? '#00FF87' : '#3B82F6'} />
                ))}
              </Bar>
            </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Activity History</h1>
          <p className="text-[#9CA3AF]">Dive deep into your performance data.</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="glass px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border-[#2E2E2E]">
            <Calendar size={14} /> {dateRange} <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-10 overflow-x-auto pb-4 custom-scrollbar">
        {[
          { id: 'workouts', label: 'Workouts', icon: <Dumbbell size={16} /> },
          { id: 'nutrition', label: 'Nutrition', icon: <Utensils size={16} /> },
          { id: 'hydration', label: 'Hydration', icon: <Droplet size={16} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all shrink-0 ${activeTab === tab.id ? 'bg-[#00FF87] text-[#0D0D0D]' : 'bg-[#1A1A1A] text-[#9CA3AF] hover:bg-[#222]'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'workouts' && renderWorkouts()}
      {activeTab === 'nutrition' && renderNutrition()}
      {activeTab === 'hydration' && renderHydration()}
    </div>
  );
};

export default Activity;
