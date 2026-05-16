import React, { useState } from 'react';
import { 
  Flame, 
  Droplet, 
  TrendingUp, 
  Activity, 
  Weight, 
  Calendar, 
  Plus, 
  Calculator,
  CheckCircle,
  ChevronRight,
  Target
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';

const Dashboard = ({ navigate, waterCount, calorieLog, isLoggedIn, currentUser, setWaterCount, showToast }) => {
  // Mock Data
  const calorieData = [
    { day: 'Mon', kcal: 2100 },
    { day: 'Tue', kcal: 1950 },
    { day: 'Wed', kcal: 2200 },
    { day: 'Thu', kcal: 1800 },
    { day: 'Fri', kcal: 2400 },
    { day: 'Sat', kcal: 2300 },
    { day: 'Sun', kcal: 1420 },
  ];

  const workoutData = [
    { day: 'Mon', mins: 45 },
    { day: 'Tue', mins: 30 },
    { day: 'Wed', mins: 0 },
    { day: 'Thu', mins: 50 },
    { day: 'Fri', mins: 45 },
    { day: 'Sat', mins: 60 },
    { day: 'Sun', mins: 25 },
  ];

  const [weightLogs, setWeightLogs] = useState([
    { date: '2024-05-01', weight: 82.5, bmi: 24.1, notes: 'Steady progress' },
    { date: '2024-05-03', weight: 81.8, bmi: 23.9, notes: 'Water weight drop' },
    { date: '2024-05-05', weight: 81.5, bmi: 23.8, notes: 'Feeling leaner' },
    { date: '2024-05-07', weight: 81.2, bmi: 23.7, notes: 'Morning check' },
    { date: '2024-05-08', weight: 80.8, bmi: 23.4, notes: 'New low!' },
  ]);

  const [bmiInput, setBmiInput] = useState({ height: 185, weight: 80.8 });
  const calculatedBmi = (bmiInput.weight / ((bmiInput.height/100)**2)).toFixed(1);

  const getBmiCategory = (val) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-[#3B82F6]', bar: 'bg-[#3B82F6]' };
    if (val < 25) return { label: 'Normal', color: 'text-[#00FF87]', bar: 'bg-[#00FF87]' };
    if (val < 30) return { label: 'Overweight', color: 'text-[#FFB800]', bar: 'bg-[#FFB800]' };
    return { label: 'Obese', color: 'text-[#FF4B4B]', bar: 'bg-[#FF4B4B]' };
  };

  const bmiInfo = getBmiCategory(calculatedBmi);

  const addWeightEntry = (e) => {
    e.preventDefault();
    const date = e.target.date.value;
    const weight = parseFloat(e.target.weight.value);
    const bmi = (weight / ((bmiInput.height/100)**2)).toFixed(1);
    setWeightLogs([...weightLogs, { date, weight, bmi, notes: 'Log entry' }]);
    showToast('Weight log updated!');
    e.target.reset();
  };

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto flex flex-col gap-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Calories', val: '1420/2200', sub: 'kcal today', color: 'text-[#00FF87]', bg: 'bg-[#00FF87]/10', icon: <Flame /> },
          { label: 'Hydration', val: `${waterCount}/8`, sub: 'glasses of water', color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10', icon: <Droplet /> },
          { label: 'Streak', val: '7 Runs', sub: 'Active days', color: 'text-[#00FF87]', bg: 'bg-[#00FF87]/10', icon: <TrendingUp /> },
          { label: 'Workouts', val: '4/5', sub: 'Plan sessions', color: 'text-[#A855F7]', bg: 'bg-[#A855F7]/10', icon: <Activity /> },
          { label: 'BMI', val: calculatedBmi, sub: bmiInfo.label, color: 'text-white', bg: 'bg-white/10', icon: <Target /> },
        ].map((card, i) => (
          <div key={i} className="glass p-5 rounded-3xl flex flex-col items-center text-center">
            <div className={`w-10 h-10 rounded-full ${card.bg} ${card.color} flex items-center justify-center mb-3`}>
              {React.cloneElement(card.icon, { size: 20 })}
            </div>
            <h4 className="text-[10px] font-black uppercase text-[#9CA3AF] mb-1">{card.label}</h4>
            <div className={`text-xl font-black ${card.color}`}>{card.val}</div>
            <div className="text-[9px] text-[#9CA3AF] uppercase font-bold mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Charts area */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="glass p-8 rounded-[40px]">
            <h3 className="text-xl font-bold uppercase mb-8 flex items-center gap-2">
              <Activity className="text-[#00FF87]" size={20} /> 7-Day Performance
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={calorieData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2E2E2E" vertical={false} />
                  <XAxis dataKey="day" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2E2E2E', borderRadius: '12px' }}
                    itemStyle={{ color: '#00FF87' }}
                  />
                  <Line type="monotone" dataKey="kcal" stroke="#00FF87" strokeWidth={4} dot={{ r: 6, fill: '#00FF87', strokeWidth: 0 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass p-8 rounded-[40px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold uppercase flex items-center gap-2">
                <Weight className="text-[#A855F7]" size={20} /> Weight Progression
              </h3>
              <form onSubmit={addWeightEntry} className="flex gap-2">
                <input name="date" type="date" required className="bg-[#0D0D0D] border border-[#2E2E2E] rounded-lg px-3 py-1 text-xs" />
                <input name="weight" type="number" step="0.1" placeholder="kg" required className="w-16 bg-[#0D0D0D] border border-[#2E2E2E] rounded-lg px-3 py-1 text-xs" />
                <button type="submit" className="p-2 bg-[#A855F7] rounded-lg text-[#0D0D0D]"><Plus size={16} /></button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col gap-1 max-h-[200px] overflow-y-auto pr-4">
                {weightLogs.slice().reverse().map((log, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-[#1A1A1A]/40 border border-[#2E2E2E] mb-2">
                    <div>
                      <div className="text-[10px] font-black text-[#9CA3AF] uppercase">{log.date}</div>
                      <div className="text-sm font-bold">{log.weight} kg</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-[#00FF87] uppercase">BMI {log.bmi}</div>
                      <div className="text-[8px] text-[#9CA3AF]">{log.notes}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weightLogs}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2E2E2E', borderRadius: '12px' }}
                    />
                    <Area type="monotone" dataKey="weight" stroke="#A855F7" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="flex flex-col gap-8">
          {/* BMI Calculator */}
          <div className="glass p-8 rounded-[40px]">
            <h3 className="text-lg font-bold uppercase mb-6 flex items-center gap-2">
              <Calculator size={18} className="text-[#00FF87]" /> BMI Calculator
            </h3>
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-[#9CA3AF] uppercase">Height (cm)</label>
                <input 
                  type="number" 
                  value={bmiInput.height}
                  onChange={(e) => setBmiInput({...bmiInput, height: e.target.value})}
                  className="bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 text-sm focus:border-[#00FF87] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-[#9CA3AF] uppercase">Weight (kg)</label>
                <input 
                  type="number" 
                  value={bmiInput.weight}
                  onChange={(e) => setBmiInput({...bmiInput, weight: e.target.value})}
                  className="bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 text-sm focus:border-[#00FF87] outline-none"
                />
              </div>
            </div>
            
            <div className="text-center p-6 bg-[#0D0D0D] rounded-3xl border border-[#2E2E2E]">
              <div className="text-4xl font-black mb-1">{calculatedBmi}</div>
              <div className={`text-[10px] font-black uppercase tracking-widest ${bmiInfo.color}`}>{bmiInfo.label}</div>
              <div className="w-full h-1 bg-[#222] rounded-full mt-4 overflow-hidden">
                <div className={`h-full ${bmiInfo.bar}`} style={{ width: `${Math.min((calculatedBmi/40)*100, 100)}%` }}></div>
              </div>
            </div>
          </div>

          {/* Today's Plan */}
          <div className="glass p-8 rounded-[40px]">
            <h3 className="text-lg font-bold uppercase mb-6 flex items-center gap-2">
              <Calendar size={18} className="text-[#3B82F6]" /> Today's Plan
            </h3>
            
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-[#00FF87]/5 border border-[#00FF87]/20">
                <div className="text-[10px] font-black text-[#00FF87] uppercase mb-1">Workout</div>
                <div className="font-bold text-sm">Leg Day Power</div>
                <div className="text-[10px] text-[#9CA3AF] mt-1">Starting in 2 hours</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#1A1A1A] border border-[#2E2E2E]">
                <div className="text-[10px] font-black text-[#9CA3AF] uppercase mb-1">Next Meal</div>
                <div className="font-bold text-sm">Grilled Salmon</div>
                <div className="text-[10px] text-[#00FF87] mt-1">580 kcal · 40g Protein</div>
              </div>

              <div className="p-6 bg-[#3B82F6]/5 border border-[#3B82F6]/20 rounded-2xl">
                <div className="flex justify-between items-center mb-3">
                  <div className="text-[10px] font-black text-[#3B82F6] uppercase">Hydration</div>
                  <button 
                    onClick={() => setWaterCount(Math.min(waterCount + 1, 8))}
                    className="p-1 px-2 bg-[#3B82F6] text-[#0D0D0D] rounded-md text-[9px] font-black uppercase"
                  >
                    + Add Glass
                  </button>
                </div>
                <div className="text-2xl font-black">{waterCount}/8 <span className="text-[10px] text-[#9CA3AF]">GLASSES</span></div>
                <div className="w-full h-1.5 bg-[#0D0D0D] rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-[#3B82F6]" style={{ width: `${(waterCount/8)*100}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
