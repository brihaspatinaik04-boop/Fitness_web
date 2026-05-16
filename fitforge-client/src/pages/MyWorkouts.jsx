import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Calendar, Plus, Trophy, Activity, Dumbbell, TrendingUp, ChevronDown, Check, X, Flame, Search, BookOpen } from 'lucide-react';
import { api } from '../api';

const EXERCISE_LIST = [
  'Bench Press', 'Squat', 'Deadlift', 'Overhead Press', 'Pull-ups', 'Barbell Row',
  'Lat Pulldown', 'Leg Press', 'Bicep Curls', 'Tricep Extensions', 'Leg Curls', 'Leg Extensions'
];

const MyWorkouts = ({ showToast }) => {
  const [activeDate, setActiveDate] = useState(new Date().toISOString().slice(0, 10));
  const [showModal, setShowModal] = useState(false);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ totalWorkouts: 0, streak: 0, totalVolume: 0, avgDuration: 0 });
  const [prs, setPrs] = useState([]);
  const [chartExercise, setChartExercise] = useState('Bench Press');
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Workout Library State
  const [libraryExercises, setLibraryExercises] = useState([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [librarySearch, setLibrarySearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedExercise, setSelectedExercise] = useState(null); // For details modal

  const [modalData, setModalData] = useState({
    date: activeDate,
    duration: 60,
    status: 'completed',
    notes: '',
    exercises: []
  });

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('fitforge_token');
      const [logsRes, statsRes, prsRes, chartRes] = await Promise.all([
        api.getCustomWorkouts(token),
        api.getWorkoutStats(token),
        api.getPRs(token),
        api.getWorkoutProgress(chartExercise, token)
      ]);
      setLogs(logsRes.data);
      setStats(statsRes);
      setPrs(prsRes.prs);
      setChartData(chartRes.data);
    } catch (err) {
      showToast('Failed to load workout data', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [chartExercise]);

  useEffect(() => {
    setModalData(prev => ({ ...prev, date: activeDate }));
  }, [activeDate]);


  const handleAddExercise = () => {
    setModalData(prev => ({
      ...prev,
      exercises: [...prev.exercises, { name: 'Bench Press', sets: 3, reps: 10, weight: 60 }]
    }));
  };

  const handleUpdateExercise = (index, field, value) => {
    const updated = [...modalData.exercises];
    updated[index][field] = field === 'name' ? value : Number(value);
    setModalData(prev => ({ ...prev, exercises: updated }));
  };

  const handleRemoveExercise = (index) => {
    const updated = [...modalData.exercises];
    updated.splice(index, 1);
    setModalData(prev => ({ ...prev, exercises: updated }));
  };

  const saveWorkout = async () => {
    try {
      const token = localStorage.getItem('fitforge_token');
      await api.saveCustomWorkout(modalData, token);
      showToast('Workout saved successfully!');
      setShowModal(false);
      fetchData();
    } catch (err) {
      showToast('Failed to save workout', 'error');
    }
  };

  // Fetch exercises from wger.de API
  const fetchLibraryExercises = async (search = '', category = 'all') => {
    setLibraryLoading(true);
    try {
      let url = 'https://wger.de/api/v2/exerciseinfo/?limit=50';
      
      if (category !== 'all') {
        const categoryMap = { 'chest': 11, 'back': 12, 'shoulders': 13, 'arms': 8, 'legs': 9, 'core': 10 };
        if (categoryMap[category]) url += `&category=${categoryMap[category]}`;
      }

      if (search) {
        url = `https://wger.de/api/v2/exerciseinfo/?name=${encodeURIComponent(search)}&language=2`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      
      let results = [];
      if (false) { // Skip specialized search parsing for now
        results = (data.suggestions || []).map(s => ({
          id: s.data.id,
          name: s.value,
          description: s.data.description || '',
          category: { name: s.data.category || 'General' },
          images: []
        }));
      } else {
        results = (data.results || []).map(ex => {
          // Find English translation or first available
          const trans = ex.translations?.find(t => t.language === 2) || ex.translations?.[0] || {};
          return {
            id: ex.id,
            name: ex.name || trans.name || 'Unknown Exercise',
            description: ex.description || trans.description || '',
            category: ex.category || { name: 'General' },
            images: ex.images || [],
            videos: ex.videos || [],
            muscles: ex.muscles || [],
            muscles_secondary: ex.muscles_secondary || [],
            category_id: ex.category?.id
          };
        });
      }
      
      setLibraryExercises(results.filter(ex => ex.name));
    } catch (error) {
      console.error('Failed to fetch exercises:', error);
    } finally {
      setLibraryLoading(false);
    }
  };

  useEffect(() => {
    fetchLibraryExercises(librarySearch, selectedCategory);
  }, [librarySearch, selectedCategory]);

  const getWeekDates = () => {
    const curr = new Date(activeDate);
    const day = curr.getDay() || 7;
    if (day !== 1) curr.setDate(curr.getDate() - (day - 1));

    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(curr);
      d.setDate(d.getDate() + i);
      return d.toISOString().slice(0, 10);
    });
  };

  const weekDates = getWeekDates();
  const getDayLabel = (dateStr) => new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });
  const isToday = (dateStr) => new Date().toISOString().slice(0, 10) === dateStr;

  const getDayStatusClass = (dateStr) => {
    const log = logs.find(l => l.date === dateStr);
    if (!log) return 'border-[#2E2E2E]';
    if (log.status === 'completed') return 'border-[#00FF87] bg-[#00FF87]/10';
    if (log.status === 'rest') return 'border-[#9CA3AF] bg-[#1A1A1A]';
    if (log.status === 'missed') return 'border-[#FF4B4B] bg-[#FF4B4B]/10';
    return 'border-[#2E2E2E]';
  };

  const openLogForDay = (dateStr, status) => {
    setActiveDate(dateStr);
    const existingLog = logs.find(l => l.date === dateStr);
    if (existingLog) {
      setModalData(existingLog);
    } else {
      setModalData({ date: dateStr, duration: 60, status, notes: '', exercises: [] });
    }
    setShowModal(true);
  };

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="glass p-6 rounded-2xl border border-[#2E2E2E]">
          <div className="text-[#9CA3AF] text-sm font-bold uppercase mb-2">Workouts this week</div>
          <div className="text-3xl font-black">{stats.totalWorkouts}/7</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-[#2E2E2E]">
          <div className="text-[#9CA3AF] text-sm font-bold uppercase mb-2">Current streak</div>
          <div className="text-3xl font-black">{stats.streak} days</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-[#2E2E2E]">
          <div className="text-[#9CA3AF] text-sm font-bold uppercase mb-2">Total volume</div>
          <div className="text-3xl font-black">{(stats.totalVolume / 1000).toFixed(1)}k kg</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-[#2E2E2E]">
          <div className="text-[#9CA3AF] text-sm font-bold uppercase mb-2">Average duration</div>
          <div className="text-3xl font-black">{stats.avgDuration} min</div>
        </div>
      </div>

      <div className="glass p-8 rounded-[40px] border border-[#2E2E2E] mb-10">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-tight">Weekly log</h2>
            <p className="text-[#9CA3AF] mt-2 text-sm">Tap a day to add a workout, rest, or update a record.</p>
          </div>
          <div className="flex gap-3 items-center">
            <input
              type="date"
              value={activeDate}
              onChange={(e) => setActiveDate(e.target.value)}
              className="bg-[#1A1A1A] border border-[#2E2E2E] p-2 rounded-lg text-[#00FF87] font-bold"
            />
            <button onClick={() => openLogForDay(activeDate, 'completed')} className="btn-primary py-2 px-6">
              Log workout
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-4 pb-4 md:pb-0 md:grid md:grid-cols-7 no-scrollbar snap-x">
          {weekDates.map(dateStr => {
            const log = logs.find(l => l.date === dateStr);
            const isActive = activeDate === dateStr;
            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setActiveDate(dateStr)}
                className={`relative flex flex-col p-4 rounded-2xl border-2 text-left transition-all min-w-[120px] md:min-w-0 snap-center ${getDayStatusClass(dateStr)} ${isActive ? 'ring-2 ring-white scale-105 z-10' : ''}`}
              >
                {isToday(dateStr) && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#00FF87] text-[#0D0D0D] text-[10px] font-black px-2 py-1 rounded-full uppercase">Today</div>}
                <span className="text-[#9CA3AF] text-[10px] font-black uppercase tracking-widest text-center">{getDayLabel(dateStr)}</span>
                <span className="text-xl font-bold text-center mt-2 mb-3">{dateStr.split('-')[2]}</span>
                {log ? (
                  <div className="text-[11px] font-bold uppercase text-center overflow-hidden text-ellipsis whitespace-nowrap">
                    {log.status === 'completed' ? `${log.duration}m • ${Math.round(log.kcal || 0)}` : log.status === 'rest' ? 'Rest' : 'Missed'}
                  </div>
                ) : (
                  <div className="text-[10px] text-[#00FF87] uppercase font-bold text-center">Add</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10">
        <div className="lg:col-span-2 glass p-8 rounded-[40px] border border-[#2E2E2E]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-tight">Progress tracker</h2>
              <p className="text-[#9CA3AF] text-sm mt-2">Choose an exercise to follow progress over time.</p>
            </div>
            <select
              value={chartExercise}
              onChange={(e) => setChartExercise(e.target.value)}
              className="bg-[#1A1A1A] border border-[#2E2E2E] text-white p-2 text-sm rounded-lg"
            >
              {EXERCISE_LIST.map(ex => <option key={ex} value={ex}>{ex}</option>)}
            </select>
          </div>
          <div className="h-[300px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2E2E2E" vertical={false} />
                  <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fontSize: 12 }} tickFormatter={(val) => val.slice(5)} />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} domain={['auto', 'auto']} />
                  <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#00FF87', borderRadius: '12px' }} itemStyle={{ color: '#00FF87' }} />
                  <Line type="monotone" dataKey="weight" stroke="#00FF87" strokeWidth={3} dot={{ r: 4, fill: '#00FF87' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-[#9CA3AF]">Not enough data to graph {chartExercise} yet.</div>
            )}
          </div>
        </div>

        <div className="glass p-8 rounded-[40px] border border-[#2E2E2E]">
          <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">Personal bests</h2>
          <div className="space-y-4">
            {prs.length > 0 ? prs.map((pr, idx) => (
              <div key={idx} className="bg-[#1A1A1A] p-4 rounded-2xl border border-[#2E2E2E]">
                <div className="text-sm uppercase text-[#9CA3AF] mb-1">{pr.date}</div>
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="font-bold uppercase">{pr.name}</div>
                    <div className="text-[#9CA3AF] text-sm">Best lift</div>
                  </div>
                  <div className="text-2xl font-black text-[#FFB800]">{pr.weight} kg</div>
                </div>
              </div>
            )) : (
              <div className="text-[#9CA3AF] text-sm text-center py-10">No PRs yet. Log a workout to start building records.</div>
            )}
          </div>
        </div>
      </div>

      <div className="glass p-8 rounded-[40px] border border-[#2E2E2E] mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold uppercase tracking-tight">Recent sessions</h2>
          <span className="text-[#9CA3AF] text-sm">Easy view of your last logs</span>
        </div>
        <div className="space-y-4">
          {logs.length > 0 ? logs.map(log => (
            <div key={log._id} className="bg-[#1A1A1A] p-5 rounded-3xl border border-[#2E2E2E] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-sm uppercase text-[#9CA3AF]">{log.date}</div>
                <div className="font-bold text-lg mt-2">{log.status === 'completed' ? 'Workout completed' : log.status === 'rest' ? 'Rest day' : 'Missed session'}</div>
              </div>
              <div className="text-sm text-[#9CA3AF] grid grid-cols-2 gap-4">
                <div>{log.duration || 0} min</div>
                <div>{Math.round(log.kcal || 0)} cal</div>
                <div>{log.volume || 0} kg</div>
                <div>{log.exercises?.length || 0} exercises</div>
              </div>
              <button
                onClick={() => {
                  setModalData({ ...log, date: new Date().toISOString().slice(0, 10), _id: undefined });
                  setActiveDate(new Date().toISOString().slice(0, 10));
                  setShowModal(true);
                }}
                className="text-[#00FF87] hover:text-white transition-colors text-sm font-bold uppercase"
              >
                Repeat
              </button>
            </div>
          )) : (
            <div className="text-[#9CA3AF] text-center py-10">No workout history yet. Log a session to see it here.</div>
          )}
        </div>
      </div>

      {/* Workout Library Section */}
      <div className="glass p-8 rounded-[40px] border border-[#2E2E2E] mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-2">
              <BookOpen size={24} className="text-[#00FF87]" /> Workout Library
            </h2>
            <p className="text-[#9CA3AF] text-sm mt-2">Explore exercises from the wger.de database</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                placeholder="Search exercises..."
                value={librarySearch}
                onChange={(e) => setLibrarySearch(e.target.value)}
                className="bg-[#1A1A1A] border border-[#2E2E2E] p-3 pl-10 rounded-lg text-white w-full md:w-64"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#1A1A1A] border border-[#2E2E2E] text-white p-3 rounded-lg"
            >
              <option value="all">All Categories</option>
              <option value="chest">Chest</option>
              <option value="back">Back</option>
              <option value="shoulders">Shoulders</option>
              <option value="arms">Arms</option>
              <option value="legs">Legs</option>
              <option value="core">Core</option>
            </select>
          </div>
        </div>

        {libraryLoading ? (
          <div className="flex items-center justify-center py-10">
            <div className="text-[#00FF87] animate-spin mr-3">
              <Dumbbell size={24} />
            </div>
            <span className="text-[#9CA3AF]">Loading exercises...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {libraryExercises.map(exercise => (
              <div key={exercise.id} className="bg-[#1A1A1A] p-4 rounded-2xl border border-[#2E2E2E] hover:border-[#00FF87] transition-all group overflow-hidden">
                {exercise.images && exercise.images.length > 0 ? (
                  <div className="h-40 -mx-4 -mt-4 mb-4 overflow-hidden bg-[#0D0D0D]">
                    <img 
                      src={exercise.images[0].image} 
                      alt={exercise.name}
                      className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                ) : exercise.muscles && exercise.muscles.length > 0 ? (
                  <div className="h-40 -mx-4 -mt-4 mb-4 flex items-center justify-center bg-[#0D0D0D] p-4 relative group-hover:bg-[#00FF87]/5 transition-colors">
                    <img 
                      src={exercise.muscles[0].image_url_main} 
                      alt="Target Muscle"
                      className="h-full object-contain brightness-75 group-hover:brightness-100 transition-all"
                    />
                    <div className="absolute bottom-2 right-4 text-[8px] font-black uppercase text-[#9CA3AF] tracking-widest">
                      Targets: {exercise.muscles[0].name}
                    </div>
                  </div>
                ) : (
                  <div className="h-40 -mx-4 -mt-4 mb-4 flex items-center justify-center bg-[#0D0D0D] overflow-hidden relative">
                    <img 
                      src={
                        exercise.category_id === 11 ? `https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400&h=300` :
                        exercise.category_id === 9 ? `https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&q=80&w=400&h=300` :
                        exercise.category_id === 8 ? `https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=400&h=300` :
                        exercise.category_id === 12 ? `https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&q=80&w=400&h=300` :
                        exercise.category_id === 10 ? `https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=400&h=300` :
                        `https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400&h=300&sig=${exercise.id}`
                      } 
                      alt="Workout"
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Dumbbell size={40} className="text-[#00FF87]/50 group-hover:text-[#00FF87] transition-colors" />
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold uppercase text-sm leading-tight text-[#00FF87]">{exercise.name}</h4>
                  <button
                    onClick={() => {
                      const newExercise = {
                        name: exercise.name,
                        sets: 3,
                        reps: 10,
                        weight: 0
                      };
                      setModalData(prev => ({
                        ...prev,
                        exercises: [...prev.exercises, newExercise]
                      }));
                      setShowModal(true);
                      showToast(`Added ${exercise.name}`);
                    }}
                    className="p-1 bg-[#00FF87] text-[#0D0D0D] rounded-lg hover:bg-white transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF] font-bold uppercase mb-3">
                  <span className="bg-[#2E2E2E] px-2 py-0.5 rounded">{exercise.category?.name || 'Exercise'}</span>
                  <span>#{exercise.id}</span>
                </div>

                {exercise.description && (
                  <div 
                    className="text-[#9CA3AF] text-xs line-clamp-2 prose prose-invert mb-4" 
                    dangerouslySetInnerHTML={{ __html: exercise.description }} 
                  />
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedExercise(exercise)}
                    className="flex-1 py-2 bg-[#2E2E2E] text-white text-[10px] font-bold uppercase rounded-lg hover:bg-[#3E3E3E] flex items-center justify-center gap-2"
                  >
                    <BookOpen size={14} /> Tutorial
                  </button>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + ' exercise form')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#FF0000]/10 text-[#FF0000] rounded-lg hover:bg-[#FF0000]/20 transition-colors"
                    title="Watch on YouTube"
                  >
                    <Activity size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {!libraryLoading && libraryExercises.length === 0 && (
          <div className="text-[#9CA3AF] text-center py-10">
            No exercises found. Try adjusting your search or category.
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#0D0D0D]/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-3xl p-6 md:p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#2E2E2E]">
              <div>
                <h2 className="text-2xl font-bold uppercase text-[#00FF87]">Log for {modalData.date}</h2>
                <p className="text-[#9CA3AF] text-sm mt-2">Use the quick form to save the session fast.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-[#9CA3AF] hover:text-white"><X size={24} /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-[#9CA3AF] text-xs font-bold uppercase mb-2">Status</label>
                <select
                  value={modalData.status}
                  onChange={(e) => setModalData({ ...modalData, status: e.target.value })}
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] p-3 rounded-lg text-white"
                >
                  <option value="completed">Completed workout</option>
                  <option value="rest">Rest day</option>
                  <option value="missed">Missed session</option>
                </select>
              </div>
              <div>
                <label className="block text-[#9CA3AF] text-xs font-bold uppercase mb-2">Duration</label>
                <input
                  type="number"
                  value={modalData.duration}
                  onChange={(e) => setModalData({ ...modalData, duration: Number(e.target.value) })}
                  disabled={modalData.status !== 'completed'}
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] p-3 rounded-lg text-white disabled:opacity-50"
                  min="0"
                />
              </div>
            </div>

            {modalData.status === 'completed' && (
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold uppercase">Exercises</h3>
                  <button onClick={handleAddExercise} className="text-[#00FF87] flex items-center gap-2 text-xs font-bold uppercase"><Plus size={16} /> Add exercise</button>
                </div>
                <div className="space-y-4">
                  {modalData.exercises.map((ex, idx) => (
                    <div key={idx} className="bg-[#0D0D0D] p-4 rounded-2xl border border-[#2E2E2E]">
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <select
                          value={ex.name}
                          onChange={(e) => handleUpdateExercise(idx, 'name', e.target.value)}
                          className="w-full md:w-1/3 bg-[#1A1A1A] border border-[#2E2E2E] p-3 rounded text-sm"
                        >
                          {EXERCISE_LIST.map(el => <option key={el} value={el}>{el}</option>)}
                        </select>
                        <div className="grid grid-cols-3 gap-3 flex-1">
                          <input type="number" value={ex.sets} onChange={(e) => handleUpdateExercise(idx, 'sets', e.target.value)} className="bg-[#1A1A1A] border border-[#2E2E2E] p-3 rounded text-sm text-center" placeholder="Sets" />
                          <input type="number" value={ex.reps} onChange={(e) => handleUpdateExercise(idx, 'reps', e.target.value)} className="bg-[#1A1A1A] border border-[#2E2E2E] p-3 rounded text-sm text-center" placeholder="Reps" />
                          <input type="number" value={ex.weight} onChange={(e) => handleUpdateExercise(idx, 'weight', e.target.value)} className="bg-[#1A1A1A] border border-[#2E2E2E] p-3 rounded text-sm text-center" placeholder="kg" />
                        </div>
                        <button onClick={() => handleRemoveExercise(idx)} className="text-[#FF4B4B] hover:text-white"><X size={20} /></button>
                      </div>
                    </div>
                  ))}
                  {modalData.exercises.length === 0 && <div className="text-[#9CA3AF] text-sm text-center py-4">Add one exercise to keep this log simple.</div>}
                </div>
              </div>
            )}

            <div className="mb-8">
              <label className="block text-[#9CA3AF] text-xs font-bold uppercase mb-2">Notes</label>
              <textarea
                value={modalData.notes}
                onChange={(e) => setModalData({ ...modalData, notes: e.target.value })}
                className="w-full bg-[#0D0D0D] border border-[#2E2E2E] p-3 rounded-lg text-white min-h-[100px]"
                placeholder="How did you feel? Any form cues?"
              />
            </div>

            <button onClick={saveWorkout} className="btn-primary w-full py-4 text-lg">Save session</button>
          </div>
        </div>
      )}

      {/* Exercise Details Modal */}
      {selectedExercise && (
        <div className="fixed inset-0 bg-[#0D0D0D]/95 backdrop-blur-md z-[60] flex items-center justify-center p-4">
          <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-[32px] p-6 md:p-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-scaleIn">
            <button 
              onClick={() => setSelectedExercise(null)}
              className="absolute top-6 right-6 p-2 bg-[#2E2E2E] rounded-full text-[#9CA3AF] hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="inline-block px-3 py-1 bg-[#00FF87]/10 text-[#00FF87] rounded-full text-[10px] font-black uppercase tracking-widest">
                  {selectedExercise.category?.name}
                </div>
                <h2 className="text-4xl font-black uppercase text-white leading-none tracking-tighter">
                  {selectedExercise.name}
                </h2>
                
                <div className="prose prose-invert max-w-none">
                  <h3 className="text-sm font-bold uppercase text-[#9CA3AF] tracking-widest mb-4">Instructions</h3>
                  <div 
                    className="text-[#D1D5DB] leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: selectedExercise.description }} 
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => {
                      const newEx = { name: selectedExercise.name, sets: 3, reps: 10, weight: 0 };
                      setModalData(prev => ({ ...prev, exercises: [...prev.exercises, newEx] }));
                      setSelectedExercise(null);
                      setShowModal(true);
                      showToast(`Added ${selectedExercise.name}`);
                    }}
                    className="flex-1 btn-primary py-4 text-sm font-black uppercase tracking-widest"
                  >
                    Add to Workout
                  </button>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedExercise.name + ' tutorial')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 bg-[#FF0000] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
                  >
                    <Activity size={18} /> YouTube
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                {selectedExercise.videos && selectedExercise.videos.length > 0 ? (
                  <div className="rounded-2xl overflow-hidden bg-black aspect-video border border-[#2E2E2E]">
                    <video 
                      controls 
                      className="w-full h-full"
                      src={selectedExercise.videos[0].video}
                    />
                  </div>
                ) : selectedExercise.images && selectedExercise.images.length > 0 ? (
                  <div className="rounded-2xl overflow-hidden bg-[#0D0D0D] p-8 border border-[#2E2E2E]">
                    <img 
                      src={selectedExercise.images[0].image} 
                      className="w-full h-auto object-contain max-h-80"
                      alt={selectedExercise.name}
                    />
                    <p className="text-center text-[#9CA3AF] text-[10px] mt-4 font-bold uppercase tracking-widest">Form Reference</p>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#0D0D0D] aspect-video flex flex-col items-center justify-center border border-[#2E2E2E] text-[#2E2E2E]">
                    <Dumbbell size={60} />
                    <p className="mt-4 text-[#9CA3AF] text-xs font-bold">No visual guide available</p>
                  </div>
                )}

                <div className="bg-[#00FF87]/5 border border-[#00FF87]/20 p-6 rounded-2xl">
                  <h4 className="text-xs font-bold text-[#00FF87] uppercase mb-4 tracking-widest">Pro Tips</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-xs text-[#D1D5DB]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FF87] mt-1"></div>
                      Focus on controlled eccentrics for maximum hypertrophy.
                    </li>
                    <li className="flex items-start gap-3 text-xs text-[#D1D5DB]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FF87] mt-1"></div>
                      Breathe out during the concentric phase (effort).
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyWorkouts;
