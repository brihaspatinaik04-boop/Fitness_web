import React, { useState } from 'react';
import { Utensils, Search, Plus, Trash2, PieChart as PieIcon, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { FOOD_DB } from '../data/foods';

const Nutrition = ({ navigate, calorieLog, setCalorieLog, isLoggedIn, showToast }) => {
  const [activeTab, setActiveTab] = useState('meal-plan');
  const [selectedDay, setSelectedDay] = useState('Mon');
  const [searchQuery, setSearchQuery] = useState('');
  const [caloriesLogged, setCaloriesLogged] = useState([]);
  const [mealPlan, setMealPlan] = useState([
    { id: 1, type: 'Breakfast', name: 'Oatmeal with Berries', kcal: 420, p: 15, c: 62, f: 12 },
    { id: 2, type: 'Lunch', name: 'Grilled Chicken Salad', kcal: 650, p: 48, c: 55, f: 14 },
    { id: 3, type: 'Dinner', name: 'Salmon with Quinoa', kcal: 580, p: 40, c: 48, f: 18 },
    { id: 4, type: 'Snack', name: 'Greek Yogurt', kcal: 200, p: 14, c: 16, f: 8 }
  ]);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Macro Totals
  const totals = caloriesLogged.reduce((acc, curr) => {
    acc.kcal += curr.kcal;
    acc.p += curr.p;
    acc.c += curr.c;
    acc.f += curr.f;
    return acc;
  }, { kcal: 0, p: 0, c: 0, f: 0 });

  const targets = { kcal: 2500, p: 180, c: 300, f: 80 };

  const chartData = [
    { name: 'Protein', value: totals.p, color: '#00FF87' },
    { name: 'Carbs', value: totals.c, color: '#3B82F6' },
    { name: 'Fats', value: totals.f, color: '#FFB800' }
  ];

  const logFood = (food, grams) => {
    const factor = grams / 100;
    const entry = {
      id: Date.now(),
      name: food.name,
      grams: parseInt(grams),
      kcal: Math.round(food.kcalPer100g * factor),
      p: Math.round(food.protein * factor),
      c: Math.round(food.carbs * factor),
      f: Math.round(food.fats * factor)
    };
    setCaloriesLogged([entry, ...caloriesLogged]);
    showToast(`Logged ${grams}g of ${food.name}`);
    setSearchQuery('');
  };

  const deleteEntry = (id) => {
    setCaloriesLogged(caloriesLogged.filter(e => e.id !== id));
  };

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Nutrition Hub</h1>
          <p className="text-[#9CA3AF]">Fuel your performance with precision.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#1A1A1A] p-1.5 rounded-2xl border border-[#2E2E2E]">
          {['meal-plan', 'calorie-tracker', 'macros'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${activeTab === tab ? 'bg-[#00FF87] text-[#0D0D0D]' : 'text-[#9CA3AF] hover:text-white'}`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'meal-plan' && (
        <div className="animate-fade">
          {/* Day Selector */}
          <div className="flex justify-center gap-2 md:gap-4 mb-12">
            {days.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex flex-col items-center justify-center border transition-all ${selectedDay === day ? 'bg-[#00FF87]/10 border-[#00FF87] text-[#00FF87]' : 'bg-[#1A1A1A] border-[#2E2E2E] text-[#9CA3AF] hover:border-[#9CA3AF]'}`}
              >
                <span className="text-[10px] font-black uppercase">{day}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              {mealPlan.map(meal => (
                <div key={meal.id} className="glass p-6 rounded-3xl flex justify-between items-center group hover:border-[#00FF87]/30 transition-all">
                  <div>
                    <div className="text-[10px] font-black text-[#00FF87] uppercase mb-1">{meal.type}</div>
                    <h3 className="text-xl font-bold mb-3">{meal.name}</h3>
                    <div className="flex gap-3">
                      <span className="px-2 py-1 bg-[#222] rounded-lg text-[10px] font-bold text-[#9CA3AF]">P: {meal.p}g</span>
                      <span className="px-2 py-1 bg-[#222] rounded-lg text-[10px] font-bold text-[#9CA3AF]">C: {meal.c}g</span>
                      <span className="px-2 py-1 bg-[#222] rounded-lg text-[10px] font-bold text-[#9CA3AF]">F: {meal.f}g</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black mb-2">{meal.kcal} <span className="text-xs text-[#9CA3AF] uppercase">kcal</span></div>
                    <button className="text-[10px] font-bold text-[#3B82F6] hover:underline flex items-center justify-end gap-1">
                      <RefreshCw size={12} /> SWAP
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="glass p-8 rounded-3xl flex flex-col items-center justify-center text-center border-dashed border-2 border-[#2E2E2E]">
              <div className="w-20 h-20 bg-[#222] rounded-full flex items-center justify-center mb-6">
                <RefreshCw size={32} className="text-[#9CA3AF]" />
              </div>
              <h3 className="text-2xl font-bold mb-2 uppercase">Custom Macro Split</h3>
              <p className="text-[#9CA3AF] mb-8 max-w-sm">Not feeling this week's plan? Let our AI regenerate a new split based on your target 2,500 kcal.</p>
              <button 
                onClick={() => showToast('Regenerating meal plan...')}
                className="btn-primary flex items-center gap-2"
              >
                Regenerate Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'calorie-tracker' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade">
          <div className="lg:col-span-1">
            <div className="glass p-8 rounded-[32px] sticky top-24">
              <h2 className="text-xl font-bold mb-6 uppercase tracking-tight">Log Intake</h2>
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search food DB..." 
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#00FF87]"
                />
              </div>

              {searchQuery && (
                <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto mb-6 p-2 bg-[#0D0D0D] rounded-xl border border-[#2E2E2E]">
                  {FOOD_DB.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase())).map(food => (
                    <div key={food.id} className="p-4 rounded-lg bg-[#1A1A1A] hover:bg-[#222] transition-all group">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-sm uppercase">{food.name}</span>
                        <span className="text-[10px] text-[#9CA3AF]">{food.kcalPer100g} kcal / 100g</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input 
                          type="number" 
                          id={`grams-${food.id}`}
                          defaultValue={100}
                          className="w-20 bg-[#0D0D0D] border border-[#2E2E2E] rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-[#00FF87]"
                        />
                        <button 
                          onClick={() => logFood(food, document.getElementById(`grams-${food.id}`).value)}
                          className="flex-1 px-3 py-1.5 bg-[#00FF87] text-[#0D0D0D] rounded-lg text-[10px] font-black uppercase hover:bg-[#00CC6A]"
                        >
                          Log Food
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-6 bg-[#00FF87]/5 border border-[#00FF87]/20 rounded-2xl">
                <div className="text-[10px] font-black text-[#00FF87] uppercase mb-4 tracking-widest">Today's Summary</div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-4xl font-black leading-none">{totals.kcal}</div>
                    <div className="text-[10px] text-[#9CA3AF] uppercase font-bold mt-1">Total kCal</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#00FF87]">{Math.round((totals.kcal / targets.kcal) * 100)}%</div>
                    <div className="text-[8px] text-[#9CA3AF] uppercase font-bold">Of Daily Cap</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass p-8 rounded-[32px]">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold uppercase tracking-tight">Today's Log</h2>
                <div className="text-xs text-[#9CA3AF] font-bold uppercase">{new Date().toDateString()}</div>
              </div>

              {caloriesLogged.length === 0 ? (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-4 opacity-30">
                    <Utensils size={32} />
                  </div>
                  <p className="text-[#9CA3AF] italic text-sm">No food logged yet for today.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <div className="grid grid-cols-6 p-4 text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest border-b border-[#2E2E2E]">
                    <div className="col-span-2">Food Item</div>
                    <div>Grams</div>
                    <div>kCal</div>
                    <div>Macros</div>
                    <div className="text-right">Action</div>
                  </div>
                  {caloriesLogged.map(entry => (
                    <div key={entry.id} className="grid grid-cols-6 p-4 items-center bg-[#1A1A1A]/30 hover:bg-[#1A1A1A]/80 transition-all rounded-xl border border-transparent hover:border-[#2E2E2E]">
                      <div className="col-span-2 font-bold text-sm uppercase">{entry.name}</div>
                      <div className="text-xs text-[#9CA3AF]">{entry.grams}g</div>
                      <div className="text-sm font-black">{entry.kcal}</div>
                      <div className="text-[10px] font-bold text-[#9CA3AF]">
                        <span className="text-[#00FF87]">{entry.p}P</span> / 
                        <span className="text-[#3B82F6]"> {entry.c}C</span> / 
                        <span className="text-[#FFB800]"> {entry.f}F</span>
                      </div>
                      <div className="text-right">
                        <button onClick={() => deleteEntry(entry.id)} className="p-2 text-[#FF4B4B] hover:bg-[#FF4B4B]/10 rounded-lg">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'macros' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade">
          <div className="glass p-10 rounded-[40px] flex flex-col justify-center">
            <h2 className="text-3xl font-black uppercase mb-10 tracking-tighter">DAILY MACRO SPLIT</h2>
            
            <div className="flex flex-col gap-8">
              {[
                { label: 'Protein', val: totals.p, target: targets.p, unit: 'g', color: 'bg-[#00FF87]' },
                { label: 'Carbs', val: totals.c, target: targets.c, unit: 'g', color: 'bg-[#3B82F6]' },
                { label: 'Fats', val: totals.f, target: targets.f, unit: 'g', color: 'bg-[#FFB800]' },
              ].map(macro => (
                <div key={macro.label}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-black uppercase">{macro.label}</span>
                    <span className="text-xs font-bold">{macro.val}{macro.unit} / <span className="text-[#9CA3AF]">{macro.target}{macro.unit}</span></span>
                  </div>
                  <div className="h-2 w-full bg-[#1A1A1A] rounded-full overflow-hidden border border-[#2E2E2E]">
                    <div 
                      className={`h-full ${macro.color} shadow-[0_0_10px_rgba(255,255,255,0.1)] transition-all duration-1000`}
                      style={{ width: `${Math.min((macro.val / macro.target) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-10 rounded-[40px] h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <PieIcon className="text-[#00FF87] opacity-20" size={80} />
            </div>
            <h3 className="text-xl font-bold uppercase mb-8 z-10">Relative Distribution</h3>
            <div className="w-full h-full max-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-6 mt-4">
              {chartData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#9CA3AF]">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Nutrition;
