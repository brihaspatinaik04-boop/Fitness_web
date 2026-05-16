import React, { useState } from 'react';
import { Check, Zap, Crown, ShieldCheck, ArrowRight, Star } from 'lucide-react';

const Pricing = ({ setSelectedPlan, navigate, showToast }) => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'yearly'

  const plans = [
    {
      name: 'Free',
      id: 'free',
      price: { monthly: 0, yearly: 0 },
      icon: <Zap size={24} className="text-[#9CA3AF]" />,
      features: [
        'Basic 10 Workouts',
        'Manual Calorie Log',
        'Basic Hydration Tracking',
        'X No Meal Planner',
        'X No Custom Analytics'
      ],
      color: 'border-[#2E2E2E]'
    },
    {
      name: 'Pro',
      id: 'pro',
      price: { monthly: 499, yearly: 3999 },
      popular: true,
      icon: <Crown size={24} className="text-[#00FF87]" />,
      features: [
        'Unlimited Workout Library',
        'Macro Nutrient Tracker',
        'AI Meal Planner',
        'Smart Reminders',
        'Detailed Analytics & Charts',
        'BMI Health Metrics'
      ],
      color: 'border-[#00FF87]'
    },
    {
      name: 'Elite',
      id: 'elite',
      price: { monthly: 999, yearly: 7999 },
      icon: <Star size={24} className="text-[#00D1FF]" />,
      features: [
        'Everything in Pro',
        'Personalized Coach Scaling',
        'Priority Coach Chat Support',
        'Advanced Predictive Analytics',
        'FitForge exclusive accessories'
      ],
      color: 'border-[#00D1FF]'
    }
  ];

  const handleChoosePlan = (plan) => {
    setSelectedPlan({ ...plan, billingCycle });
    showToast(`Selected ${plan.name} (${billingCycle})`);
    navigate('payment');
  };

  return (
    <div className="p-6 md:p-12 animate-fade max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Choose Your <span className="text-[#00FF87]">Evolution</span></h1>
        <p className="text-[#9CA3AF] max-w-xl mx-auto">Flexible plans designed to take you from zero to elite performance. No long-term contracts, cancel anytime.</p>
        
        {/* Toggle */}
        <div className="mt-10 flex items-center gap-4 justify-center bg-[#1A1A1A] p-2 rounded-2xl border border-[#2E2E2E] w-fit mx-auto">
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${billingCycle === 'monthly' ? 'bg-[#00FF87] text-[#0D0D0D]' : 'text-[#9CA3AF]'}`}
          >
            Monthly
          </button>
          <button 
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${billingCycle === 'yearly' ? 'bg-[#00FF87] text-[#0D0D0D]' : 'text-[#9CA3AF]'}`}
          >
            Yearly <span className="ml-1 text-[10px] bg-[#00FF87]/20 px-1.5 py-0.5 rounded text-[#00FF87]">-33%</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {plans.map((plan) => (
          <div key={plan.id} className={`glass rounded-[40px] p-8 md:p-10 border-2 ${plan.color} relative flex flex-col h-full transform transition-all duration-300 hover:scale-[1.02]`}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#00FF87] text-[#0D0D0D] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                Most Popular
              </div>
            )}
            
            <div className="flex justify-between items-start mb-8">
              <div className="w-14 h-14 bg-[#0D0D0D] rounded-2xl flex items-center justify-center border border-[#2E2E2E]">
                {plan.icon}
              </div>
              <div className="text-right">
                <div className="text-3xl font-black">₹{billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly}</div>
                <div className="text-xs text-[#9CA3AF] font-bold uppercase">{billingCycle === 'monthly' ? '/ Month' : '/ Year'}</div>
              </div>
            </div>

            <h2 className="text-2xl font-black uppercase mb-3 tracking-tight">{plan.name}</h2>
            <p className="text-sm text-[#9CA3AF] mb-8 font-medium">Standard access for individual progression.</p>

            <div className="flex flex-col gap-4 mb-10 flex-grow">
              {plan.features.map((feat, i) => (
                <div key={i} className={`flex items-center gap-3 text-sm ${feat.startsWith('X') ? 'text-[#9CA3AF]/40' : 'text-white'}`}>
                  {feat.startsWith('X') ? <div className="text-[10px] font-black w-5 text-center">✕</div> : <Check size={18} className="text-[#00FF87]" />}
                  <span className="font-medium">{feat.replace('X ', '')}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => handleChoosePlan(plan)}
              style={{ 
                backgroundColor: plan.id === 'free' ? 'transparent' : (plan.id === 'pro' ? '#00FF87' : '#00D1FF'),
                color: plan.id === 'free' ? 'white' : '#0D0D0D',
                border: plan.id === 'free' ? '1px solid #2E2E2E' : 'none'
              }}
              className="w-full py-4 text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2 rounded-xl transition-all hover:scale-[1.02]"
            >
              Choose Plan <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Trust Badge */}
      <div className="mt-16 flex items-center gap-3 px-6 py-3 bg-[#1A1A1A] rounded-2xl border border-[#2E2E2E] text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
        <ShieldCheck size={16} className="text-[#00FF87]" /> Secured by Stripe SSL encryption
      </div>
    </div>
  );
};

export default Pricing;
