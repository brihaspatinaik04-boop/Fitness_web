import React from 'react';
import { Lock, X } from 'lucide-react';

const AuthModal = ({ onClose, onLogin }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-fade">
      <div className="glass max-w-md w-full p-8 rounded-3xl relative text-center">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-[#9CA3AF] hover:text-white"
        >
          <X size={24} />
        </button>

        <div className="w-20 h-20 rounded-full bg-[#00FF87]/10 flex items-center justify-center text-[#00FF87] mx-auto mb-6">
          <Lock size={40} />
        </div>

        <h2 className="text-3xl font-bold mb-4 uppercase">Access Restricted</h2>
        <p className="text-[#9CA3AF] mb-8 leading-relaxed">
          Please log in to your account to access our premium workout plans and personalized tracking features.
        </p>

        <div className="flex flex-col gap-4">
          <button 
            onClick={() => { onLogin(); onClose(); }} 
            className="btn-primary w-full py-4 text-lg"
          >
            Login to FitForge
          </button>
          <button 
            onClick={() => { onLogin(); onClose(); }} 
            className="btn-outline w-full py-4 text-lg"
          >
            Create New Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
