import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvents } from '../context/EventContext';
import SolarSystem from '../components/three/SolarSystem';
import EventDetailsPanel from '../components/EventDetailsPanel';
import RegistrationModal from '../components/RegistrationModal';

export default function SolarSystemPage() {
  const navigate = useNavigate();
  const { events, selectedEvent, selectEvent, clearSelection, loading, error } = useEvents();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [systemSpeed, setSystemSpeed] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const handleEventSelect = (event) => {
    selectEvent(event);
  };

  const handleClosePanel = () => {
    clearSelection();
  };

  const handleRegisterClick = () => {
    setIsRegisterOpen(true);
  };

  const handleCloseRegister = () => {
    setIsRegisterOpen(false);
  };

  if (loading) {
    return (
      <div className="loading-screen bg-[#020205]">
        <div className="loader">
          <div className="orbit-spinner">
            <div className="orbit-line"></div>
            <div className="orbit-line"></div>
            <div className="orbit-line"></div>
          </div>
          <p className="loading-text font-mono text-amber-500 mt-4 animate-pulse">
            CALIBRATING GALACTIC MAP SENSORS...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="solar-system-page bg-black text-white h-screen w-screen overflow-hidden relative">
      {/* 3D Solar System Canvas */}
      <SolarSystem 
        events={events} 
        onEventSelect={handleEventSelect} 
        selectedEvent={selectedEvent}
        speedMultiplier={isPaused ? 0 : systemSpeed}
      />

      {/* Sci-Fi HUD HUD Overlays */}
      <div className="hud-overlay pointer-events-none absolute inset-0 flex flex-col justify-between p-6">
        
        {/* Top Header */}
        <div className="hud-header flex justify-between items-center w-full pointer-events-auto">
          <button 
            onClick={() => navigate('/')} 
            className="hud-back-btn flex items-center gap-2 border border-amber-500/30 bg-black/60 backdrop-blur-md px-4 py-2 rounded font-mono text-xs text-amber-500 hover:bg-amber-500/20 transition"
          >
            <span>🛸</span> RETURN TO EARTH
          </button>
          
          <div className="hud-title text-center hidden md:block">
            <h1 className="text-sm font-bold tracking-[0.2em] text-amber-400 font-mono">GALACTIC EXPLORATION DECK</h1>
            <p className="text-[10px] text-zinc-500 font-mono">SECTOR: TECHNOVISTA_EVENTS_2K26</p>
          </div>

          <div className="hud-status font-mono text-[10px] text-emerald-400 flex items-center gap-2 bg-black/60 border border-emerald-500/20 px-3 py-1.5 rounded">
            <span className="animate-ping h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block"></span>
            <span>SYSTEMS ONLINE</span>
          </div>
        </div>

        {/* Bottom Navigation / Help HUD */}
        <div className="hud-footer flex justify-between items-end w-full pointer-events-auto">
          <div className="hud-instructions bg-black/60 border border-zinc-800/40 p-4 rounded backdrop-blur-md max-w-xs font-mono text-[10px] text-zinc-400">
            <h4 className="text-amber-500 font-semibold mb-1">STELLAR INSTRUCTIONS:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Drag to orbit camera</li>
              <li>Pinch / Scroll to zoom in/out</li>
              <li>Click a planet to download event data logs</li>
            </ul>
          </div>

          {/* Quick HUD controls */}
          <div className="hud-controls flex gap-4 bg-black/60 border border-zinc-800/40 p-3 rounded backdrop-blur-md font-mono text-xs">
            <button 
              onClick={() => setIsPaused(!isPaused)} 
              className={`px-3 py-1 rounded transition text-[10px] ${isPaused ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'bg-zinc-800 text-zinc-400'}`}
            >
              {isPaused ? '▶ RESUME ORBITS' : '⏸ PAUSE ORBITS'}
            </button>
          </div>
        </div>
      </div>

      {/* Side Event Info Dashboard Overlay */}
      <AnimatePresence>
        {selectedEvent && (
          <EventDetailsPanel 
            event={selectedEvent} 
            onClose={handleClosePanel} 
            onRegister={handleRegisterClick}
          />
        )}
      </AnimatePresence>

      {/* Registration Modal Overlay */}
      <RegistrationModal 
        event={selectedEvent} 
        isOpen={isRegisterOpen} 
        onClose={handleCloseRegister}
      />
    </div>
  );
}
