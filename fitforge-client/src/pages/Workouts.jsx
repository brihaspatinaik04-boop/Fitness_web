import React, { useState, useEffect } from 'react';
import { Dumbbell, Clock, Zap, ChevronDown, ChevronUp, Plus, Calendar, RefreshCw } from 'lucide-react';
import { api } from '../api';

const Workouts = ({ navigate, isLoggedIn, showToast }) => {
  const [workouts, setWorkouts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [weeklyPlan, setWeeklyPlan] = useState({
    Mon: null, Tue: null, Wed: null, Thu: null, Fri: null, Sat: null, Sun: null
  });

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const token = localStorage.getItem('fitforge_token');
        const data = await api.getWorkouts(token);
        setWorkouts(data);
      } catch (err) {
        showToast('Failed to load workouts', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchWorkouts();
  }, []);

  const categories = ['All', 'Strength', 'HIIT', 'Yoga', 'Cardio', 'Recovery'];

  const filteredWorkouts = filter === 'All' 
    ? workouts 
    : workouts.filter(w => w.category === filter);

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Beginner': return 'text-[#00FF87] bg-[#00FF87]/10';
      case 'Intermediate': return 'text-[#FFB800] bg-[#FFB800]/10';
      case 'Advanced': return 'text-[#FF4B4B] bg-[#FF4B4B]/10';
      default: return 'text-white bg-white/10';
    }
  };

  const assignWorkout = (day, workoutName) => {
    setWeeklyPlan(prev => ({ ...prev, [day]: workoutName }));
    showToast(`Assigned ${workoutName} to ${day}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <RefreshCw className="text-[#00FF87] animate-spin" size={48} />
        <p className="text-sm font-bold text-[#9CA3AF] uppercase tracking-widest">Forging Workout Library...</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Workout Explorer</h1>
          <p className="text-[#9CA3AF]">Discover and schedule your next session.</p>
        </div>
        
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-[#00FF87] text-[#0D0D0D]' : 'bg-[#1A1A1A] text-[#9CA3AF] hover:bg-[#222222]'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Workout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {filteredWorkouts.map(workout => (
          <div key={workout.id} className="flex flex-col">
            <div className={`glass rounded-3xl p-6 flex flex-col h-full border ${expandedPlan === workout.id ? 'border-[#00FF87]' : 'border-[#2E2E2E]'} transition-all`}>
              <div className="w-full h-32 rounded-2xl bg-gradient-to-br from-[#00FF87]/20 to-[#A855F7]/20 mb-6 flex items-center justify-center">
                <Dumbbell size={48} className="text-[#00FF87] opacity-50" />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold uppercase leading-tight">{workout.name}</h3>
                <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${getDifficultyColor(workout.difficulty)}`}>
                  {workout.difficulty}
                </span>
              </div>

              <div className="flex gap-4 text-xs text-[#9CA3AF] font-medium mb-6">
                <div className="flex items-center gap-1"><Clock size={14} /> {workout.duration}m</div>
                <div className="flex items-center gap-1"><Zap size={14} /> {workout.kcal}kcal</div>
              </div>

              <button 
                onClick={() => setExpandedPlan(expandedPlan === workout.id ? null : workout.id)}
                className="btn-outline w-full py-3 flex items-center justify-center gap-2 text-sm"
              >
                {expandedPlan === workout.id ? 'Close Details' : 'View Plan'}
                {expandedPlan === workout.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            {/* Expanded Schedule Panel */}
            {expandedPlan === workout.id && (
              <div className="mt-4 glass p-6 rounded-3xl border border-[#00FF87]/30 col-span-full animate-fade">
                <h4 className="text-sm font-bold uppercase text-[#00FF87] mb-6 flex items-center gap-2">
                  <Calendar size={16} /> 5-Day Power Schedule
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {workout.schedule.map(s => (
                    <div key={s.day} className="bg-[#0D0D0D] p-4 rounded-2xl border border-[#2E2E2E]">
                      <div className="text-[10px] font-black text-[#9CA3AF] uppercase mb-3">Day {s.day}</div>
                      <div className="flex flex-col gap-3">
                        {s.exercises.map((ex, idx) => (
                          <div key={idx}>
                            <div className="text-xs font-bold text-white leading-tight">{ex.name}</div>
                            <div className="text-[10px] text-[#00FF87] font-bold">{ex.sets} × {ex.reps}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => showToast(`Added ${workout.name} to active plans`)}
                  className="btn-primary w-full mt-8 py-4 flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Add to My Active Plans
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Weekly Planner */}
      <div className="glass p-8 md:p-12 rounded-[40px] border border-[#2E2E2E]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Weekly Planner</h2>
            <p className="text-[#9CA3AF]">Structure your week for maximum gains.</p>
          </div>
          <div className="px-4 py-2 bg-[#00FF87]/10 text-[#00FF87] rounded-full text-xs font-bold uppercase">
            Active: Sprint Cycle
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-4">
          {Object.keys(weeklyPlan).map(day => (
            <div key={day} className="flex flex-col gap-3">
              <div className="text-center font-black uppercase text-xs text-[#9CA3AF] tracking-widest">{day}</div>
              <div className="group relative">
                <button className="w-full h-32 glass rounded-2xl flex flex-col items-center justify-center gap-2 border-dashed border-2 border-[#2E2E2E] hover:border-[#00FF87] transition-all">
                  {weeklyPlan[day] ? (
                    <div className="p-4 text-center">
                      <div className="text-[10px] font-black text-[#00FF87] uppercase mb-1">Assigned</div>
                      <div className="text-xs font-bold leading-tight">{weeklyPlan[day]}</div>
                    </div>
                  ) : (
                    <>
                      <Plus size={24} className="text-[#2E2E2E] group-hover:text-[#00FF87]" />
                      <span className="text-[10px] font-bold text-[#2E2E2E] group-hover:text-[#00FF87] uppercase">Assign</span>
                    </>
                  )}
                </button>
                
                {/* Dropdown Menu (Simplified) */}
                <div className="absolute top-full left-0 w-full mt-2 glass rounded-xl hidden group-hover:block z-20 max-h-48 overflow-y-auto p-2">
                  {workouts.map(w => (
                    <button 
                      key={w.id} 
                      onClick={() => assignWorkout(day, w.name)}
                      className="w-full text-left p-2 text-[10px] font-bold hover:bg-[#00FF87] hover:text-[#0D0D0D] rounded-lg transition-colors"
                    >
                      {w.name}
                    </button>
                  ))}
                  <button 
                    onClick={() => assignWorkout(day, null)}
                    className="w-full text-left p-2 text-[10px] font-bold text-[#FF4B4B] hover:bg-[#FF4B4B]/10 rounded-lg mt-1"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workouts;
