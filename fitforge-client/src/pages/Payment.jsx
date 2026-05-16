import React, { useEffect, useState } from 'react';
import { ShieldCheck, CreditCard, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { api } from '../api';

const Payment = ({ selectedPlan, currentUser, showToast, navigate, setTransactions, transactions }) => {
  const [loading, setLoading] = useState(false);

  // Load Razorpay Script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!selectedPlan) {
      showToast('Please select a plan first', 'error');
      navigate('pricing');
      return;
    }

    setLoading(true);

    try {
      const res = await loadRazorpayScript();
      if (!res) {
        showToast('Razorpay SDK failed to load. Are you online?', 'error');
        return;
      }

      const token = localStorage.getItem('fitforge_token');
      
      // 1. Create Order on Backend
      const orderRes = await api.createRazorpayOrder({
        planId: selectedPlan.id,
        billing: selectedPlan.billingCycle
      }, token);

      const { orderId, amount, currency, keyId } = orderRes;

      // 2. Initialize Razorpay Options
      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: "FitForge Performance",
        description: `Subscription for ${selectedPlan.name} (${selectedPlan.billingCycle})`,
        image: "https://fitforge.com/logo.png", // Replace with your actual logo
        order_id: orderId,
        handler: async function (response) {
          try {
            // 3. Verify Payment on Backend
            const verifyRes = await api.verifyRazorpayPayment({
              ...response,
              planId: selectedPlan.id,
              billing: selectedPlan.billingCycle,
              baseAmount: amount / 1.18, // Rough estimate for display
              gst: amount - (amount / 1.18)
            }, token);

            if (verifyRes.success) {
              showToast('Evolution Unlocked! Payment Successful.', 'success');
              setTransactions([...transactions, { 
                id: response.razorpay_payment_id, 
                plan: selectedPlan.name,
                date: new Date().toLocaleDateString()
              }]);
              navigate('dashboard');
            }
          } catch (err) {
            showToast('Verification failed. Contact support if amount was deducted.', 'error');
          }
        },
        prefill: {
          name: currentUser?.name || "",
          email: currentUser?.email || "",
        },
        notes: {
          address: "FitForge Headquarters"
        },
        theme: {
          color: "#00FF87"
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error('Payment Error:', err);
      showToast('Could not initialize payment. Try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedPlan) return <div className="p-20 text-center">No plan selected. Redirecting...</div>;

  return (
    <div className="p-6 md:p-12 animate-fade max-w-4xl mx-auto">
      <div className="glass p-10 rounded-[40px] border border-[#2E2E2E]">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-[#00FF87]/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <CreditCard size={40} className="text-[#00FF87]" />
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tight mb-2">Secure Checkout</h1>
          <p className="text-[#9CA3AF]">You're one step away from joining the elite.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Order Summary */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-[#9CA3AF]">Order Summary</h3>
            <div className="bg-[#0D0D0D] p-6 rounded-3xl border border-[#2E2E2E]">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-white uppercase">{selectedPlan.name} Plan</span>
                <span className="text-[#00FF87] font-black">₹{selectedPlan.price[selectedPlan.billingCycle]}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-[#9CA3AF] mb-4">
                <span>Billing Cycle</span>
                <span className="uppercase">{selectedPlan.billingCycle}</span>
              </div>
              <div className="border-t border-[#2E2E2E] pt-4 flex justify-between items-center">
                <span className="font-bold">Total (incl. GST)</span>
                <span className="text-2xl font-black text-white">
                  ₹{Math.round(selectedPlan.price[selectedPlan.billingCycle] * 1.18)}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {[
                'Instant access to all features',
                'Secure encryption by Razorpay',
                'Cancel or downgrade anytime'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#9CA3AF] font-medium">
                  <CheckCircle2 size={14} className="text-[#00FF87]" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <button 
              onClick={handlePayment}
              disabled={loading}
              style={{ 
                background: selectedPlan.id === 'elite' ? '#00D1FF' : '#00FF87',
                color: '#0D0D0D',
                boxShadow: selectedPlan.id === 'elite' ? '0 0 20px rgba(0,209,255,0.2)' : '0 0 20px rgba(0,255,135,0.2)'
              }}
              className="w-full py-5 text-lg font-black uppercase tracking-widest flex items-center justify-center gap-3 group rounded-xl transition-all hover:scale-[1.02]"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin"></div>
              ) : (
                <>
                  Pay with Razorpay <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
            <div className="mt-6 flex items-center justify-center gap-4 text-[#9CA3AF]">
              <div className="flex items-center gap-1 text-[10px] uppercase font-bold">
                <Lock size={12} /> Secure
              </div>
              <div className="flex items-center gap-1 text-[10px] uppercase font-bold">
                <ShieldCheck size={12} /> Verified
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
