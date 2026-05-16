import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Send, User, Bot, Sparkles, ShieldCheck, Dumbbell, Info, Zap, MessageSquare, HeartHandshake } from 'lucide-react';

const API_KEY = import.meta.env.VITE_GOOGLE_AI_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const Support = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'bot', 
      text: "Welcome to FitForge! I'm your AI Coach. I specialize in helping beginners navigate the gym for the first time. Whether you're nervous about your first day or just don't know where to start, I'm here to help. What can I do for you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e, textOverride = null) => {
    e?.preventDefault();
    const messageText = textOverride || input;
    if (!messageText.trim() || isLoading) return;

    setShowWelcome(false);

    const userMessage = { 
      role: 'user', 
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "You are the FitForge Beginner's Coach, a friendly, ultra-empathetic, and knowledgeable gym expert. Your primary audience is people who are nervous, intimidated, or completely new to the gym. 1. Use simple language (no 'hypertrophy' or 'progressive overload' without simple explanations). 2. Focus on 'Gym Confidence' - tell them it's okay to feel lost and that everyone started somewhere. 3. Prioritize safety: always mention proper form and listening to one's body. 4. Give actionable, small steps (e.g., 'Just walk on the treadmill for 10 minutes to get comfortable with the environment'). 5. Explain gym etiquette (wiping machines, not hogging equipment) to help them blend in. 6. Be encouraging and use positive reinforcement. If they mention pain, advise them to stop and consult a professional."
      });

      const chat = model.startChat({
        history: messages.map(m => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.text }],
        })),
      });

      const result = await chat.sendMessage(messageText);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: "I'm having a quick breather! Please try again in a moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    { label: "Day 1 Guide", query: "I'm going to the gym for the first time tomorrow. What exactly should I do from the moment I walk in?", icon: <Zap size={14} /> },
    { label: "Gym Anxiety", query: "I feel like everyone is watching me and I don't know what I'm doing. How do I get over this?", icon: <HeartHandshake size={14} /> },
    { label: "What to Wear?", query: "What clothes and shoes should I bring for my first day?", icon: <Info size={14} /> },
    { label: "Simple Workout", query: "Give me a very simple 20-minute workout for a complete beginner.", icon: <Dumbbell size={14} /> },
    { label: "Etiquette 101", query: "What are the unwritten rules of the gym I should know?", icon: <ShieldCheck size={14} /> }
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col bg-[#0D0D0D] animate-fade">
      {/* Header */}
      <div className="p-6 border-b border-[#2E2E2E] bg-[#1A1A1A]/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#00FF87]/20 flex items-center justify-center text-[#00FF87] border border-[#00FF87]/30 shadow-[0_0_15px_rgba(0,255,135,0.1)]">
              <Bot size={28} />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight text-white">AI Coach <span className="text-[#00FF87]">Forge</span></h1>
              <p className="text-[10px] text-[#9CA3AF] flex items-center gap-1.5 uppercase font-black tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#00FF87] animate-pulse"></span>
                Specialist: Gym Newcomers
              </p>
            </div>
          </div>
          <div className="hidden sm:flex gap-2">
             <div className="px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#2E2E2E] text-[10px] font-bold text-[#9CA3AF] uppercase">Beginner Mode</div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto">
          {showWelcome && (
            <div className="animate-slide-up">
              <div className="glass p-10 rounded-[2.5rem] mb-12 border-[#00FF87]/20 bg-gradient-to-br from-[#00FF87]/5 to-transparent relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#00FF87]/10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#00FF87] text-[#0D0D0D] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,255,135,0.3)]">
                    <Sparkles size={28} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tighter leading-tight">
                    Don't know where to <span className="text-[#00FF87]">start?</span>
                  </h2>
                  <p className="text-lg text-[#9CA3AF] leading-relaxed mb-8 max-w-2xl font-medium">
                    The gym can be intimidating, but you don't have to do it alone. I'm here to answer the questions you're "afraid" to ask. No judgment, just guidance.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {suggestions.slice(0, 4).map((s, i) => (
                      <button 
                        key={i}
                        onClick={() => handleSend(null, s.query)}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-[#1A1A1A]/50 border border-[#2E2E2E] hover:border-[#00FF87] hover:bg-[#00FF87]/5 transition-all text-left group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#2E2E2E] group-hover:bg-[#00FF87] group-hover:text-[#0D0D0D] flex items-center justify-center text-[#00FF87] transition-colors">
                          {s.icon}
                        </div>
                        <span className="font-bold text-sm uppercase tracking-tight">{s.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-8">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                    msg.role === 'user' 
                      ? 'bg-[#00FF87] text-[#0D0D0D] border-[#00FF87]' 
                      : 'bg-[#1A1A1A] text-[#00FF87] border-[#2E2E2E]'
                  }`}>
                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-5 rounded-2xl text-sm md:text-base leading-relaxed shadow-xl ${
                    msg.role === 'user' 
                      ? 'bg-[#00FF87] text-[#0D0D0D] font-bold rounded-tr-none' 
                      : 'glass border-[#2E2E2E] text-white/90 rounded-tl-none'
                  }`}>
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-3' : ''}>{line}</p>
                    ))}
                    <div className={`text-[10px] mt-4 font-black uppercase tracking-widest opacity-40 ${msg.role === 'user' ? 'text-[#0D0D0D]' : 'text-[#9CA3AF]'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-4 max-w-[80%] items-end">
                  <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] border border-[#2E2E2E] flex items-center justify-center">
                    <Bot size={20} className="text-[#00FF87]" />
                  </div>
                  <div className="p-5 rounded-2xl glass border-[#2E2E2E] rounded-tl-none flex gap-1.5">
                    <span className="w-2 h-2 bg-[#00FF87] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#00FF87] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-[#00FF87] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-[#2E2E2E] bg-[#0D0D0D]/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto">
          {!showWelcome && (
            <div className="flex flex-wrap gap-2 mb-4 animate-fade">
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(null, s.query)}
                  className="text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-[#2E2E2E] hover:border-[#00FF87] hover:text-[#00FF87] bg-[#1A1A1A]/50 transition-all flex items-center gap-2"
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSend} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#00FF87]/20 to-[#3B82F6]/20 rounded-3xl blur opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here... (e.g. 'How do I use a treadmill?')"
              className="relative w-full bg-[#1A1A1A] border border-[#2E2E2E] rounded-2xl py-5 pl-7 pr-16 focus:outline-none focus:border-[#00FF87] transition-all placeholder:text-[#4B5563] text-white font-medium"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-[#00FF87] text-[#0D0D0D] flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale shadow-[0_0_20px_rgba(0,255,135,0.2)]"
            >
              <Send size={20} />
            </button>
          </form>
          
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] text-[#4B5563] font-black uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#00FF87]" />
              Safe & Encouraging
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare size={14} className="text-[#00FF87]" />
              No Judgment Zone
            </div>
            <div className="flex items-center gap-2 text-[#9CA3AF]">
              <Zap size={14} className="text-[#00FF87]" />
              AI Powered Guidance
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #2E2E2E;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #4B5563;
          }
          @keyframes slide-up {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up {
            animation: slide-up 0.4s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Support;
