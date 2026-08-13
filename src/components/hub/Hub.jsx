import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Factory, Map, ArrowRight, Lock } from 'lucide-react';

function Hub({ systems, onSelect }) {
  const getIcon = (type) => {
    switch (type) {
      case 'home': return <Home size={26} />;
      case 'office': return <Building2 size={26} />;
      case 'company': return <Factory size={26} />;
      case 'city': return <Map size={26} />;
      default: return <Home size={26} />;
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8 overflow-y-auto">
      
      {/* رأس الصفحة */}
      <div className="w-full max-w-5xl mb-6 sm:mb-8 text-center sm:text-left">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#212529] dark:text-white tracking-tight">
          IoT Systems Hub
        </h1>
        <p className="text-xs sm:text-sm text-[#6C757D] dark:text-[#324D4E] mt-1">
          Select an active environment to launch its live dashboard.
        </p>
      </div>

      {/* شبكة الكروت */}
      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-6">
        {systems.map((sys, idx) => (
          <motion.div
            key={sys.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            onClick={() => sys.active && onSelect()}
            className={`bg-white dark:bg-[#0D1D2A] border border-[#DEE2E6] dark:border-[#1F2B33] p-5 sm:p-6 rounded-[28px] sm:rounded-[32px] shadow-sm transition-all flex flex-col justify-between h-[200px] sm:h-[220px] group ${
              sys.active 
                ? 'hover:shadow-xl hover:border-blue-500/50 cursor-pointer' 
                : 'opacity-75 cursor-not-allowed border-dashed'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl flex items-center justify-center ${sys.accent} shadow-sm ${sys.active ? 'group-hover:scale-110 transition-transform' : ''}`}>
                {getIcon(sys.iconType)}
              </div>
              <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                sys.active 
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50' 
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/50'
              }`}>
                {sys.active ? 'Online' : 'Locked / Coming Soon'}
              </span>
            </div>

            <div>
              <h3 className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${sys.active ? 'text-[#212529] dark:text-white group-hover:text-blue-500' : 'text-[#6C757D] dark:text-slate-400'}`}>
                {sys.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#6C757D] dark:text-[#324D4E] mt-1 line-clamp-2">
                {sys.active ? (sys.desc || 'Custom IoT system environment dashboard.') : 'Currently under development. Will be available soon.'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#DEE2E6] dark:border-[#1F2B33] text-xs font-semibold text-[#343A40] dark:text-slate-300">
              <span className={sys.active ? 'group-hover:text-blue-500 transition-colors' : 'text-[#6C757D] dark:text-[#324D4E]'}>
                {sys.active ? 'Launch Control' : 'Locked System'}
              </span>
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${
                sys.active 
                  ? 'bg-[#E9ECEF] dark:bg-[#13222D] group-hover:bg-blue-600 group-hover:text-white' 
                  : 'bg-[#E9ECEF]/50 dark:bg-[#13222D]/40 text-[#6C757D] dark:text-[#324D4E]'
              }`}>
                {sys.active ? <ArrowRight size={14} /> : <Lock size={14} />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

Hub.defaultProps = {
  systems: [
    { id: 'home', name: 'Smart Home', iconType: 'home', active: true, accent: 'text-blue-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'office', name: 'Smart Office', iconType: 'office', active: false, accent: 'text-orange-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'company', name: 'Smart Company', iconType: 'company', active: false, accent: 'text-purple-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'city', name: 'Smart City', iconType: 'city', active: false, accent: 'text-emerald-500 bg-[#E9ECEF] dark:bg-[#13222D]' }
  ]
};

export default Hub;