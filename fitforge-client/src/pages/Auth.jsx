import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Key, Globe, ChevronDown, X } from 'lucide-react';
import { api } from '../api';

const Auth = ({ setIsLoggedIn, setCurrentUser, showToast, navigate }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpMode, setOtpMode] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [otpPurpose, setOtpPurpose] = useState(''); // 'register', 'reset'
  const [verifiedOTP, setVerifiedOTP] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const data = await api.login({ email, password });
      setIsLoggedIn(true);
      setCurrentUser(data.user);
      localStorage.setItem('fitforge_token', data.token);
      showToast('Welcome back to FitForge!');
      navigate('dashboard');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const name = e.target.fullname.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const goal = e.target.goal.value;
    const confirmPassword = e.target.confirm?.value;

    if (confirmPassword && password !== confirmPassword) {
      setIsLoading(false);
      return showToast('Passwords do not match', 'error');
    }

    try {
      const data = await api.register({ name, email, password, goal });
      setOtpEmail(email);
      setOtpPurpose('register');
      setOtpMode(true);
      showToast('OTP sent to your email. Please verify to complete registration.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const otp = e.target.otp.value;

    try {
      if (otpPurpose === 'register') {
        const data = await api.verifyOTP({ email: otpEmail, otp });
        setIsLoggedIn(true);
        setCurrentUser(data.user);
        localStorage.setItem('fitforge_token', data.token);
        showToast('Email verified successfully! Welcome to FitForge!');
        navigate('dashboard');
      } else if (otpPurpose === 'reset') {
        // For password reset, we need to show a password reset form
        setVerifiedOTP(otp);
        setOtpMode('reset-password');
        showToast('OTP verified! Please enter your new password.');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    try {
      const data = await api.sendOTP({ email: otpEmail });
      showToast('OTP resent to your email');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const newPassword = e.target.newPassword.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (newPassword !== confirmPassword) {
      setIsLoading(false);
      return showToast('Passwords do not match', 'error');
    }

    try {
      const data = await api.resetPassword({ email: otpEmail, otp: verifiedOTP, newPassword });
      showToast('Password reset successfully! Please login with your new password.');
      setOtpMode(false);
      setActiveTab('login');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (email) => {
    setIsLoading(true);
    try {
      const data = await api.forgotPassword({ email });
      setOtpEmail(email);
      setOtpPurpose('reset');
      setOtpMode(true);
      showToast('Password reset OTP sent to your email');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-6 bg-[#0D0D0D]">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FF87]/5 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-md w-full glass p-8 rounded-[32px] border border-[#2E2E2E] shadow-2xl relative">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="logo text-3xl font-bold text-[#00FF87] mb-2 tracking-tighter">FITFORGE</div>
          <p className="text-[#9CA3AF] text-sm font-medium">FORGE YOUR BEST SELF</p>
        </div>

        {/* Pill Tabs */}
        <div className="flex bg-[#0D0D0D] p-1.5 rounded-2xl mb-8 border border-[#2E2E2E]">
          <button 
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'login' ? 'bg-[#00FF87] text-[#0D0D0D]' : 'text-[#9CA3AF] hover:text-white'}`}
          >
            LOGIN
          </button>
          <button 
            onClick={() => setActiveTab('signup')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'signup' ? 'bg-[#00FF87] text-[#0D0D0D]' : 'text-[#9CA3AF] hover:text-white'}`}
          >
            SIGNUP
          </button>
        </div>

        {activeTab === 'login' ? (
          <form className="flex flex-col gap-5" onSubmit={handleLogin}>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase">Password</label>
                <button 
                  type="button" 
                  onClick={() => {
                    const emailInput = document.querySelector('input[name="email"]');
                    const email = emailInput?.value;
                    if (email) {
                      handleForgotPassword(email);
                    } else {
                      showToast('Please enter your email first', 'error');
                    }
                  }}
                  className="text-[10px] font-bold text-[#00FF87] hover:underline"
                >
                  FORGOT PASSWORD?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3.5 pl-12 pr-12 text-white focus:outline-none focus:border-[#00FF87] transition-colors"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {resetSent && <div className="text-[11px] text-[#00FF87] text-center mt-1 font-medium italic animate-fade">Reset link sent to your email!</div>}
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-lg font-bold mt-2 shadow-[0_0_20px_rgba(0,255,135,0.2)]">
              LOGIN
            </button>

            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#2E2E2E]"></div></div>
              <span className="relative bg-[#1A1A1A] px-4 text-[10px] font-bold text-[#9CA3AF] uppercase">Or continue with</span>
            </div>

            <button 
              type="button"
              onClick={() => showToast('Github auth coming soon', 'info')}
              className="btn-outline w-full py-4 flex items-center justify-center gap-3 text-sm font-bold"
            >
              <Key size={20} /> GITHUB
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSignup}>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                <input 
                  type="text" 
                  name="fullname"
                  required
                  placeholder="John Doe"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Goal</label>
              <div className="relative">
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" size={18} />
                <select 
                  name="goal"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00FF87] appearance-none"
                  required
                >
                  <option value="lose">Lose Weight</option>
                  <option value="build">Build Muscle</option>
                  <option value="fit">Stay Fit</option>
                  <option value="endurance">Improve Endurance</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Password</label>
                <input 
                  type="password" 
                  name="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase ml-1">Confirm</label>
                <input 
                  type="password" 
                  name="confirm"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <input type="checkbox" required className="accent-[#00FF87] w-4 h-4" />
              <label className="text-[11px] text-[#9CA3AF] leading-tight">
                I agree to the <span className="text-[#00FF87]">Terms of Service</span> and <span className="text-[#00FF87]">Privacy Policy</span>.
              </label>
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-lg font-bold mt-4">
              CREATE ACCOUNT
            </button>
          </form>
        )}
      </div>

      {/* OTP Verification Modal */}
      {otpMode && otpMode !== 'reset-password' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="max-w-md w-full mx-4 glass p-8 rounded-[32px] border border-[#2E2E2E] shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#00FF87]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-[#00FF87]" />
              </div>
              <h2 className="text-xl font-bold mb-2">Verify Your Email</h2>
              <p className="text-[#9CA3AF] text-sm">
                We've sent a 6-digit code to <span className="text-[#00FF87] font-medium">{otpEmail}</span>
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleOTPVerification}>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase text-center">Enter Verification Code</label>
                <input
                  type="text"
                  name="otp"
                  required
                  maxLength="6"
                  placeholder="000000"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-4 px-4 text-center text-2xl font-bold tracking-widest focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-lg font-bold">
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>

            <div className="text-center mt-6">
              <p className="text-[#9CA3AF] text-sm mb-3">
                Didn't receive the code?
              </p>
              <button
                onClick={handleResendOTP}
                disabled={isLoading}
                className="text-[#00FF87] hover:text-white transition-colors text-sm font-medium underline"
              >
                Resend Code
              </button>
            </div>

            <button
              onClick={() => setOtpMode(false)}
              className="absolute top-4 right-4 text-[#9CA3AF] hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Password Reset Modal */}
      {otpMode === 'reset-password' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="max-w-md w-full mx-4 glass p-8 rounded-[32px] border border-[#2E2E2E] shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#00FF87]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-[#00FF87]" />
              </div>
              <h2 className="text-xl font-bold mb-2">Reset Your Password</h2>
              <p className="text-[#9CA3AF] text-sm">
                Enter your new password for <span className="text-[#00FF87] font-medium">{otpEmail}</span>
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handlePasswordReset}>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  required
                  minLength="8"
                  placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#9CA3AF] uppercase">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  minLength="8"
                  placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2E2E2E] rounded-xl py-3 px-4 focus:outline-none focus:border-[#00FF87] transition-colors"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-lg font-bold">
                {isLoading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>

            <button
              onClick={() => setOtpMode(false)}
              className="absolute top-4 right-4 text-[#9CA3AF] hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Auth;
