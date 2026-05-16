import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Utensils, 
  Droplet, 
  Calendar, 
  BarChart3, 
  Calculator, 
  Star,
  Users,
  CheckCircle,
  Trophy,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// Pages
import Auth from './pages/Auth';
import Workouts from './pages/Workouts';
import MyWorkouts from './pages/MyWorkouts';
import Nutrition from './pages/Nutrition';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Hydration from './pages/Hydration';
import Activity from './pages/Activity';
import Payment from './pages/Payment';
import Support from './pages/Support';

// API
import { api } from './api';

// ── Shared UI Components ───────────────────────────────────────────────────

const Navbar = ({ isLoggedIn, user, navigate, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-[#0D0D0D]/80 backdrop-blur-md border-b border-[#2E2E2E]">
      <div 
        className="logo text-2xl font-bold text-[#00FF87] cursor-pointer"
        onClick={() => navigate('home')}
      >
        FITFORGE
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <button onClick={() => navigate('my-workouts')} className="text-sm font-medium hover:text-[#00FF87] transition-colors">My Workouts</button>
        <button onClick={() => navigate('nutrition')} className="text-sm font-medium hover:text-[#00FF87] transition-colors">Nutrition</button>
        <button onClick={() => navigate('hydration')} className="text-sm font-medium hover:text-[#00FF87] transition-colors">Hydration</button>
        <button onClick={() => navigate('pricing')} className="text-sm font-medium hover:text-[#00FF87] transition-colors">Pricing</button>
        <button onClick={() => navigate('support')} className="relative text-sm font-bold text-[#00FF87] hover:text-[#00FF87]/80 transition-colors uppercase tracking-widest flex items-center gap-2 border border-[#00FF87]/20 px-4 py-2 rounded-xl bg-[#00FF87]/5 group">
          <Bot size={16} className="group-hover:rotate-12 transition-transform" />
          Support / AI Coach
          <span className="absolute -top-2 -right-2 bg-[#00FF87] text-[#0D0D0D] text-[10px] px-1.5 py-0.5 rounded-md font-black animate-bounce">
            NEW
          </span>
        </button>
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('activity')} className="text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">History</button>
            <button onClick={() => navigate('dashboard')} className="text-sm font-bold bg-[#00FF87]/10 text-[#00FF87] px-4 py-2 rounded-lg border border-[#00FF87]/20 uppercase tracking-tighter">
              {user?.name?.split(' ')[0]}'s Portal
            </button>
            <button onClick={onLogout} className="text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">Logout</button>
          </div>
        ) : (
          <button onClick={() => navigate('login')} className="btn-primary">Get Started</button>
        )}
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 w-full glass p-6 flex flex-col gap-4 md:hidden">
          <button onClick={() => { navigate('my-workouts'); setIsMenuOpen(false); }} className="text-left py-2 border-b border-[#2E2E2E]">My Workouts</button>
          <button onClick={() => { navigate('nutrition'); setIsMenuOpen(false); }} className="text-left py-2 border-b border-[#2E2E2E]">Nutrition</button>
          <button onClick={() => { navigate('hydration'); setIsMenuOpen(false); }} className="text-left py-2 border-b border-[#2E2E2E]">Hydration</button>
          <button onClick={() => { navigate('pricing'); setIsMenuOpen(false); }} className="text-left py-2 border-b border-[#2E2E2E]">Pricing</button>
          <button onClick={() => { navigate('support'); setIsMenuOpen(false); }} className="text-left py-3 border-b border-[#2E2E2E] text-[#00FF87] font-bold flex items-center justify-between">
            <span>Support / AI Coach</span>
            <span className="bg-[#00FF87] text-[#0D0D0D] text-[10px] px-2 py-0.5 rounded-full font-black">NEW</span>
          </button>
          {isLoggedIn ? (
            <>
              <button onClick={() => { navigate('activity'); setIsMenuOpen(false); }} className="text-left py-2 border-b border-[#2E2E2E]">Activity History</button>
              <button onClick={() => { navigate('dashboard'); setIsMenuOpen(false); }} className="btn-primary w-full mt-4">Dashboard</button>
            </>
          ) : (
            <button onClick={() => { navigate('login'); setIsMenuOpen(false); }} className="btn-primary w-full mt-4">Sign In</button>
          )}
        </div>
      )}
    </nav>
  );
};

const Home = ({ navigate }) => {
  return (
    <div className="animate-fade">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FF87]/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight uppercase">
          TRAIN <span className="text-[#00FF87]">SMARTER.</span><br />
          EAT BETTER.<br />
          LIVE STRONGER.
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-[#9CA3AF] mb-10 leading-relaxed font-medium">
          The all-in-one performance platform for athletes and fitness enthusiasts. 
          Expert plans, real-time tracking, and AI-driven insights to crush your goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button onClick={() => navigate('login')} className="btn-primary text-lg px-10 py-4">Start Free Trial</button>
          <button onClick={() => navigate('pricing')} className="btn-outline text-lg px-10 py-4">Explore Plans</button>
        </div>

        {/* Stats Row */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-6xl">
          {[
            { val: '50,000+', label: 'Members', icon: <Users className="text-[#00FF87]" /> },
            { val: '300+', label: 'Workout Plans', icon: <Dumbbell className="text-[#00FF87]" /> },
            { val: '1,000+', label: 'Recipes', icon: <Utensils className="text-[#00FF87]" /> },
            { val: '98%', label: 'Satisfaction', icon: <Star className="text-[#00FF87]" /> },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center glass p-6 rounded-2xl">
              <div className="mb-3">{stat.icon}</div>
              <h3 className="text-2xl font-bold">{stat.val}</h3>
              <p className="text-sm text-[#9CA3AF] uppercase tracking-wider font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">ENGINEERED FOR EXCELLENCE</h2>
          <p className="text-[#9CA3AF] text-lg">Everything you need to transform your body and mind in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Workout Plans', desc: 'Custom 5-day schedules designed by elite trainers for every level.', icon: <Dumbbell size={32} /> },
            { title: 'Calorie Tracking', desc: 'Log meals from our database with full macro breakdown.', icon: <Utensils size={32} /> },
            { title: 'Hydration Tracker', desc: 'Stay hydrated with smart reminders and daily water goals.', icon: <Droplet size={32} /> },
            { title: 'Meal Planner', desc: 'Personalized meal plans built around your dietary goals.', icon: <Calendar size={32} /> },
            { title: 'Progress Charts', desc: 'Visualize your journey with detailed analytics and PR tracking.', icon: <BarChart3 size={32} /> },
            { title: 'BMI Calculator', desc: 'Instant body metrics to keep your health on track.', icon: <Calculator size={32} /> },
          ].map((feat, i) => (
            <div key={i} className="glass p-8 rounded-3xl group hover:border-[#00FF87] transition-all duration-500 hover:translate-y-[-8px]">
              <div className="w-16 h-16 rounded-2xl bg-[#00FF87]/10 flex items-center justify-center text-[#00FF87] mb-6 group-hover:bg-[#00FF87] group-hover:text-[#0D0D0D] transition-colors duration-500">
                {feat.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight">{feat.title}</h3>
              <p className="text-[#9CA3AF] leading-relaxed font-medium">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gradient-to-b from-transparent to-[#1A1A1A]/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 uppercase">ELITE ATHLETE TESTIMONIALS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Marcus Chen', initials: 'MC', quote: 'FitForge transformed my approach to nutrition. The macro tracking is the best in the game.', rating: 5 },
              { name: 'Sarah Jenkins', initials: 'SJ', quote: 'The 5-day strength plans are intense but rewarding. PRs are flying up!', rating: 5 },
              { name: 'David Miller', initials: 'DM', quote: 'Finally a fitness app that feels premium. The interface is clean and stats are dead on.', rating: 5 },
            ].map((test, i) => (
              <div key={i} className="glass p-8 rounded-3xl text-left relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} size={16} className="fill-[#FFB800] text-[#FFB800]" />)}
                </div>
                <p className="text-lg italic mb-8 text-white/90">"{test.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00FF87] text-[#0D0D0D] flex items-center justify-center font-black">
                    {test.initials}
                  </div>
                  <h4 className="font-bold uppercase tracking-tighter">{test.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#2E2E2E] text-center px-6">
        <div className="logo text-xl font-bold text-[#00FF87] mb-4">FITFORGE</div>
        <p className="text-sm text-[#9CA3AF] font-medium">© 2024 FitForge Performance. Forging excellence daily.</p>
      </footer>
    </div>
  );
};

// ── Main App ─────────────────────────────────────────────────────────────────

function App() {
  // Global State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [waterCount, setWaterCount] = useState(5);
  const [calorieLog, setCalorieLog] = useState([]);

  const [toast, setToast] = useState(null);
  const showToast = (message, type='success') => {
    setToast({message, type});
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('home');
    showToast('Signed out successfully');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home navigate={setCurrentPage} />;
      case 'my-workouts': return <MyWorkouts showToast={showToast} />;
      case 'workouts': return <Workouts navigate={setCurrentPage} isLoggedIn={isLoggedIn} showToast={showToast} />;
      case 'nutrition': return <Nutrition navigate={setCurrentPage} calorieLog={calorieLog} setCalorieLog={setCalorieLog} isLoggedIn={isLoggedIn} showToast={showToast} />;
      case 'hydration': return <Hydration navigate={setCurrentPage} waterCount={waterCount} setWaterCount={setWaterCount} isLoggedIn={isLoggedIn} />;
      case 'dashboard': return <Dashboard navigate={setCurrentPage} waterCount={waterCount} calorieLog={calorieLog} isLoggedIn={isLoggedIn} currentUser={currentUser} setWaterCount={setWaterCount} showToast={showToast} />;
      case 'pricing': return <Pricing navigate={setCurrentPage} setSelectedPlan={setSelectedPlan} showToast={showToast} />;
      case 'login': return <Auth navigate={setCurrentPage} setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} showToast={showToast} />;
      case 'payment': return <Payment selectedPlan={selectedPlan} currentUser={currentUser} showToast={showToast} navigate={setCurrentPage} setTransactions={setTransactions} transactions={transactions} />;
      case 'transactions': return <div className="p-20"><h2>Transaction History</h2><ul>{transactions.map((t, i) => <li key={i}>{t.plan} - Success</li>)}</ul></div>;
      case 'activity': return <Activity navigate={setCurrentPage} waterCount={waterCount} />;
      case 'support': return <Support />;
      default: return <Home navigate={setCurrentPage} />;
    }
  };

  // Auth Guard Logic
  const premiumPages = ['workouts', 'my-workouts', 'nutrition', 'hydration', 'dashboard'];
  const showGuard = premiumPages.includes(currentPage) && !isLoggedIn;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white selection:bg-[#00FF87] selection:text-[#0D0D0D]">
      <Navbar 
        isLoggedIn={isLoggedIn} 
        user={currentUser} 
        navigate={setCurrentPage} 
        onLogout={handleLogout}
      />
      
      <main>
        {renderPage()}
      </main>

      {/* Page Guard Overlay */}
      {showGuard && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',zIndex:1000,display:'flex',alignItems:'center',justifyContent:'center'}}>
          <div style={{background:'#1A1A1A',border:'1px solid #2E2E2E',borderRadius:16,padding:40,textAlign:'center',maxWidth:400}}>
            <h2 style={{color:'#fff',fontFamily:'Syne,sans-serif'}}>Login Required</h2>
            <p style={{color:'#9CA3AF'}}>Please log in to access this feature.</p>
            <div style={{marginTop: 24}}>
              <button onClick={()=>setCurrentPage('login')} style={{background:'#00FF87',color:'#000',border:'none',borderRadius:999,padding:'12px 32px',fontWeight:700,cursor:'pointer',marginRight:12}}>Login</button>
              <button onClick={()=>setCurrentPage('login')} style={{background:'transparent',color:'#fff',border:'2px solid #fff',borderRadius:999,padding:'12px 32px',fontWeight:700,cursor:'pointer'}}>Sign Up</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast System */}
      {toast && (
        <div style={{position:'fixed',bottom:24,right:24,zIndex:9999,background: toast.type==='success'?'#00FF87':'#3B82F6',color:'#000',padding:'12px 24px',borderRadius:12,fontWeight:600,boxShadow:'0 4px 20px rgba(0,0,0,0.4)',animation:'slideUp 0.3s ease'}}>
          {toast.message}
        </div>
      )}

      <style>
        {`
          @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default App;
