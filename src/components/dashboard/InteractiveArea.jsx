import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Thermometer, Tv, Coffee, Camera, X, Zap, Check, MapPin, Power, Lightbulb, Sun, Droplets, Shield } from 'lucide-react';

import overViewImg from '/overview.png';
import groundFloorImg from '/ground flor.png';
import firstFloorImg from '/1st flor.png';
import roofImg from '/roof.png';
import garageImg from '/Garage.png';
import gardenImg from '/garden.png';

function InteractiveArea({ activeZone, setActiveZone }) {
  const [currentFloorId, setCurrentFloorId] = useState('overview');
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // تحديث الوقت الحقيقي
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // المزامنة مع الـ Dynamic Island
  useEffect(() => {
    if (activeZone) {
      setCurrentFloorId(activeZone.toLowerCase());
      setSelectedRoomId(null);
      setSelectedDevice(null);
    }
  }, [activeZone]);

  const floorData = {
    overview: {
      title: 'Smart Home Overview',
      image: overViewImg,
      rooms: [] 
    },
    ground: {
      title: 'Ground Floor',
      image: groundFloorImg,
      rooms: [
        {
          id: 'reception',
          name: 'Grand Reception',
          suggestedAdd: 'Smart Blinds',
          highlight: { top: '20%', left: '30%', width: '50%', height: '60%', color: 'bg-emerald-400/30 border-emerald-400' },
          tagPos: { top: '50%', left: '55%' },
          devices: [
            { id: 'ac2', type: 'ac', name: 'Reception AC', pos: { top: '30%', left: '40%' }, status: 'Auto', temp: 24, consumption: '1.5 kW' }
          ]
        }
      ]
    },
    first: {
      title: 'Second Floor',
      image: firstFloorImg,
      rooms: [
        {
          id: 'kitchen',
          name: 'Kitchen Area',
          suggestedAdd: 'Smart Oven',
          highlight: { top: '15%', left: '10%', width: '40%', height: '45%', color: 'bg-emerald-400/30 border-emerald-400' },
          tagPos: { top: '35%', left: '30%' },
          devices: [
            { id: 'cam1', type: 'camera', name: 'Kitchen Cam 1', pos: { top: '20%', left: '15%' }, status: 'Recording', consumption: '5W' },
            { id: 'coffee1', type: 'coffee', name: 'Smart Coffee Maker', pos: { top: '45%', left: '40%' }, status: 'Standby', consumption: '15W' }
          ]
        },
        {
          id: 'living',
          name: 'Living Room',
          suggestedAdd: 'Smart Speaker',
          highlight: { top: '45%', left: '55%', width: '40%', height: '50%', color: 'bg-blue-400/30 border-blue-400' },
          tagPos: { top: '70%', left: '75%' },
          devices: [
            { id: 'ac1', type: 'ac', name: 'Living Room AC', pos: { top: '55%', left: '60%' }, status: 'Cooling', temp: 22, consumption: '1.2 kW' },
            { id: 'tv1', type: 'tv', name: 'OLED Smart TV', pos: { top: '85%', left: '85%' }, status: 'Playing', consumption: '120W' }
          ]
        }
      ]
    },
    garage: {
      title: 'Smart Garage',
      image: garageImg,
      rooms: [
        {
          id: 'garage_main',
          name: 'Parking & Repair Area',
          suggestedAdd: 'EV Charger',
          highlight: { top: '35%', left: '15%', width: '60%', height: '50%', color: 'bg-blue-400/30 border-blue-400' },
          tagPos: { top: '60%', left: '45%' },
          devices: [
            { id: 'garage_cam', type: 'camera', name: 'Entry Cam', pos: { top: '45%', left: '25%' }, status: 'Active', consumption: '4W' },
            { id: 'garage_door', type: 'shield', name: 'Smart Door Lock', pos: { top: '70%', left: '75%' }, status: 'Locked', consumption: '2W' }
          ]
        }
      ]
    },
    garden: {
      title: 'Garden & Irrigation',
      image: gardenImg,
      rooms: [
        {
          id: 'pool_area',
          name: 'Pool & Lounge',
          suggestedAdd: 'Outdoor Speaker',
          highlight: { top: '10%', left: '60%', width: '35%', height: '30%', color: 'bg-emerald-400/30 border-emerald-400' },
          tagPos: { top: '25%', left: '75%' },
          devices: [
            { id: 'pool_light', type: 'light', name: 'Pool Lights', pos: { top: '20%', left: '65%' }, status: 'On', consumption: '45W' },
            { id: 'sprinkler', type: 'droplets', name: 'Smart Sprinklers', pos: { top: '75%', left: '85%' }, status: 'Scheduled', consumption: '122W' }
          ]
        }
      ]
    },
    roof: {
      title: 'Roof & Solar Panels',
      image: roofImg,
      rooms: [
        {
          id: 'solar_grid',
          name: 'Solar Grid System',
          suggestedAdd: 'Battery Storage',
          highlight: { top: '10%', left: '15%', width: '40%', height: '40%', color: 'bg-amber-400/30 border-amber-400' },
          tagPos: { top: '30%', left: '35%' },
          devices: [
            { id: 'solar_inverter', type: 'sun', name: 'Main Inverter', pos: { top: '20%', left: '25%' }, status: 'Generating', consumption: '+3.5 kW' }
          ]
        }
      ]
    }
  };

  const currentFloor = floorData[currentFloorId] || floorData.overview;
  const activeRoom = currentFloor.rooms?.find(r => r.id === selectedRoomId);

  const formatDateTime = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + 
           ' • ' + 
           date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const subtitleText = activeRoom 
    ? activeRoom.name 
    : currentFloor.rooms?.length > 0 
      ? 'Select a zone to view details' 
      : 'System Online & Secured';

  return (
    <div className="flex-1 relative w-full h-full bg-[#F8F9FA] dark:bg-[#061826] rounded-[32px] overflow-hidden shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33]">
      
      {/* 1. الخلفية (تم تعديل التنسيق هنا لضمان ظهور الصورة كاملة) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        {/* تم تغيير object-cover إلى object-contain وإزالة أي Rotate */}
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentFloor.image}
            src={currentFloor.image} 
            alt={currentFloor.title} 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            /* استخدام w-full h-full object-contain object-center يضمن احتواء الصورة بالكامل داخل الحاوية */
            className="absolute inset-0 w-full h-full object-contain object-center filter contrast-105 opacity-90 dark:opacity-85"
          />
        </AnimatePresence>
        {/* تظليل متجاوب مع الثيم الفاتح والداكن لضمان وضوح النصوص */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F9FA]/90 via-[#F8F9FA]/10 to-[#F8F9FA]/80 dark:from-[#061826]/90 dark:via-black/10 dark:to-[#061826]/80 pointer-events-none"></div>
      </div>

      {/* 2. المحتوى العائم فوق الصورة (UI Layer) */}
      <div className="relative z-10 flex flex-col w-full h-full p-6 sm:p-8">
        
        {/* الشريط العلوي (Header) */}
        <div className="flex justify-between items-start pointer-events-none">
          <div className="pointer-events-auto">
            <motion.h2 
              key={currentFloor.title}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl font-extrabold text-[#343A40] dark:text-white tracking-tight drop-shadow-md dark:drop-shadow-lg"
            >
              {currentFloor.title}
            </motion.h2>
            <p className="text-sm sm:text-base text-[#6C757D] dark:text-emerald-400 font-medium mt-1 h-6 transition-all drop-shadow-sm dark:drop-shadow-md">
              {subtitleText}
            </p>
          </div>
          
          {/* زر الإضافة (أيقونة + فقط) */}
          <button className="pointer-events-auto bg-[#E9ECEF]/80 dark:bg-[#0D1D2A]/80 backdrop-blur-xl border border-[#DEE2E6] dark:border-[#1F2B33] p-3 rounded-xl shadow-lg hover:shadow-emerald-500/20 hover:border-[#ADB5BD] dark:hover:border-emerald-500/50 transition-all flex items-center justify-center cursor-pointer group">
            <Plus size={22} className="text-[#495057] dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors" />
          </button>
        </div>

        {/* المساحة التفاعلية للغرف (Hotspots) */}
        <div className="flex-1 relative w-full h-full mt-4">
          <AnimatePresence>
            {currentFloor.rooms?.map((room) => {
              const isSelected = selectedRoomId === room.id;
              
              return (
                <React.Fragment key={room.id}>
                  {/* مربع التظليل */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`absolute rounded-[24px] backdrop-blur-[2px] border-2 shadow-[0_0_30px_rgba(0,0,0,0.15)] dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] pointer-events-none ${room.highlight.color}`}
                      style={{
                        top: room.highlight.top,
                        left: room.highlight.left,
                        width: room.highlight.width,
                        height: room.highlight.height,
                      }}
                    />
                  )}

                  {/* العلامات العائمة الذكية */}
                  <div 
                    className="absolute z-10 flex flex-col items-center gap-2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{ top: room.tagPos.top, left: room.tagPos.left }}
                  >
                    <motion.button
                      onClick={() => {
                        setSelectedRoomId(isSelected ? null : room.id);
                        setSelectedDevice(null);
                      }}
                      className={`flex items-center gap-2 rounded-full shadow-2xl backdrop-blur-xl border cursor-pointer transition-colors p-2.5 ${
                        isSelected 
                          ? 'bg-emerald-500 text-white border-emerald-400 pl-4 pr-5' 
                          : 'bg-[#E9ECEF]/90 dark:bg-[#0D1D2A]/90 text-[#495057] dark:text-white border-[#DEE2E6] dark:border-[#1F2B33] hover:scale-105'
                      }`}
                      layout
                    >
                      {isSelected ? <Check size={18} /> : <MapPin size={18} className="text-emerald-500 dark:text-emerald-400" />}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.span 
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 'auto', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            className="text-sm font-bold whitespace-nowrap overflow-hidden"
                          >
                            {room.name}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>

                    {/* زر الإضافة المقترح */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.button
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-[#F8F9FA]/95 dark:bg-[#13222D]/95 backdrop-blur-md text-[#495057] dark:text-[#E9ECEF] border border-[#DEE2E6] dark:border-[#1F2B33] px-4 py-2 rounded-full shadow-xl text-xs font-bold flex items-center gap-1.5 hover:border-[#CED4DA] dark:hover:border-blue-500 cursor-pointer"
                        >
                          <Plus size={14} className="text-blue-500" /> Add {room.suggestedAdd}
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* الأجهزة */}
                  <AnimatePresence>
                    {isSelected && room.devices.map((device) => (
                      <motion.button
                        key={device.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        onClick={() => setSelectedDevice(device)}
                        className={`absolute z-20 w-10 h-10 rounded-full shadow-xl border-2 flex items-center justify-center cursor-pointer transition-transform hover:scale-110 transform -translate-x-1/2 -translate-y-1/2 ${
                          selectedDevice?.id === device.id
                            ? 'bg-blue-600 border-white text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] dark:shadow-[0_0_20px_rgba(37,99,235,0.6)]'
                            : 'bg-[#E9ECEF] dark:bg-[#0D1D2A] border-[#DEE2E6] dark:border-[#1F2B33] text-[#495057] dark:text-white hover:border-[#ADB5BD] dark:hover:border-slate-400'
                        }`}
                        style={{ top: device.pos.top, left: device.pos.left }}
                      >
                        {device.type === 'camera' && <Camera size={16} />}
                        {device.type === 'ac' && <Thermometer size={16} />}
                        {device.type === 'tv' && <Tv size={16} />}
                        {device.type === 'coffee' && <Coffee size={16} />}
                        {device.type === 'light' && <Lightbulb size={16} />}
                        {device.type === 'sun' && <Sun size={16} />}
                        {device.type === 'droplets' && <Droplets size={16} />}
                        {device.type === 'shield' && <Shield size={16} />}
                      </motion.button>
                    ))}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* اللائحة الذكية (Smart Panel) */}
      <AnimatePresence>
        {selectedDevice && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute top-6 right-6 bottom-6 w-[260px] sm:w-[300px] bg-[#F8F9FA]/95 dark:bg-[#0D1D2A]/95 backdrop-blur-2xl rounded-[28px] shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] p-5 flex flex-col z-40"
          >
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  {selectedDevice.type === 'camera' && <Camera size={18} />}
                  {selectedDevice.type === 'ac' && <Thermometer size={18} />}
                  {selectedDevice.type === 'tv' && <Tv size={18} />}
                  {selectedDevice.type === 'coffee' && <Coffee size={18} />}
                  {selectedDevice.type === 'light' && <Lightbulb size={18} />}
                  {selectedDevice.type === 'sun' && <Sun size={18} />}
                  {selectedDevice.type === 'droplets' && <Droplets size={18} />}
                  {selectedDevice.type === 'shield' && <Shield size={18} />}
                </div>
                <h4 className="font-bold text-[#343A40] dark:text-white text-sm sm:text-base truncate max-w-[150px]">
                  {selectedDevice.name}
                </h4>
              </div>
              <button onClick={() => setSelectedDevice(null)} className="text-[#6C757D] hover:text-[#212529] dark:text-[#ADB5BD] dark:hover:text-white cursor-pointer transition-colors p-1">
                <X size={18} />
              </button>
            </div>

            <div className="bg-[#E9ECEF]/80 dark:bg-[#13222D]/80 rounded-2xl p-4 mb-5 border border-[#CED4DA] dark:border-[#1F2B33]">
              <p className="text-[10px] font-bold text-[#6C757D] dark:text-[#324D4E] uppercase tracking-wider mb-1">Live Feed / Data</p>
              <p className="text-xs font-mono text-[#212529] dark:text-emerald-400 font-semibold">{formatDateTime(currentTime)}</p>
            </div>

            <div className="flex-1 flex flex-col gap-3">
              {selectedDevice.type === 'camera' && (
                <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative border border-[#DEE2E6] dark:border-[#1F2B33] shadow-inner">
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/70 px-2.5 py-1 rounded-md text-[10px] text-white font-bold backdrop-blur-md">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> REC
                  </div>
                  <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop" alt="Feed" className="w-full h-full object-cover opacity-85" />
                </div>
              )}

              {(selectedDevice.type === 'ac' || selectedDevice.type === 'light' || selectedDevice.type === 'droplets' || selectedDevice.type === 'shield' || selectedDevice.type === 'sun') && (
                <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center bg-[#E9ECEF]/80 dark:bg-[#13222D]/80 p-4 rounded-2xl">
                      <span className="text-xs text-[#6C757D] dark:text-slate-400">Status / Info</span>
                      <span className="text-sm font-bold text-[#212529] dark:text-white">{selectedDevice.status}</span>
                    </div>
                </div>
              )}

              <div className="mt-auto pt-4 border-t border-[#DEE2E6] dark:border-[#1F2B33] flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-[#6C757D] dark:text-slate-400">
                  <Zap size={16} className={selectedDevice.type === 'sun' ? "text-emerald-500" : "text-amber-500"} /> 
                  {selectedDevice.type === 'sun' ? 'Generation' : 'Consumption'}
                </div>
                <span className={`text-sm font-bold ${selectedDevice.type === 'sun' ? 'text-emerald-500' : 'text-[#212529] dark:text-white'}`}>
                  {selectedDevice.consumption}
                </span>
              </div>

              <button className="w-full mt-3 py-3 bg-[#E9ECEF] hover:bg-[#DEE2E6] dark:bg-[#13222D] dark:hover:bg-[#1F2B33] text-[#343A40] dark:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#CED4DA] dark:border-[#1F2B33]">
                <Power size={14} className="text-red-500" /> Turn Off Device
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default InteractiveArea;