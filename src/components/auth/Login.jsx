import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@smartlife.io');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-6 bg-[#F8F9FA] dark:bg-[#061826] transition-colors">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-[#0D1D2A] border border-[#DEE2E6] dark:border-[#1F2B33] w-full max-w-md p-8 rounded-[36px] shadow-sm flex flex-col gap-6"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#E9ECEF] dark:bg-[#13222D] flex items-center justify-center text-[#212529] dark:text-blue-400 mb-4 shadow-sm">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-bold text-[#212529] dark:text-white tracking-tight">Welcome Back</h2>
          <p className="text-xs text-[#6C757D] dark:text-[#324D4E] mt-1">Sign in to access your IoT Smart Home & Hub environment.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#343A40] dark:text-slate-300">Email Address</label>
            <div className="flex items-center gap-3 bg-[#F8F9FA] dark:bg-[#13222D] border border-[#CED4DA] dark:border-[#2B353A] px-4 py-3 rounded-2xl">
              <Mail size={18} className="text-[#ADB5BD] dark:text-[#324D4E]" />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-xs text-[#212529] dark:text-slate-100 outline-none w-full"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#343A40] dark:text-slate-300">Password</label>
            <div className="flex items-center gap-3 bg-[#F8F9FA] dark:bg-[#13222D] border border-[#CED4DA] dark:border-[#2B353A] px-4 py-3 rounded-2xl">
              <Lock size={18} className="text-[#ADB5BD] dark:text-[#324D4E]" />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent text-xs text-[#212529] dark:text-slate-100 outline-none w-full"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="mt-2 w-full py-3.5 bg-[#212529] dark:bg-blue-600 hover:bg-[#343A40] dark:hover:bg-blue-700 text-white rounded-2xl text-xs font-bold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="text-center">
          <span className="text-[11px] text-[#6C757D] dark:text-[#324D4E]">
            Prototype Mode: Click sign in with any credentials.
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;