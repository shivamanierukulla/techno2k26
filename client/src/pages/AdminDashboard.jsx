import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import EventManager from '../components/admin/EventManager';
import SponsorManager from '../components/admin/SponsorManager';
import RegistrationViewer from '../components/admin/RegistrationViewer';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('events');

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-dashboard-container min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 border-r border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between font-mono gap-6">
        <div className="space-y-8">
          <div className="brand-section">
            <h1 className="text-sm font-bold tracking-[0.25em] text-amber-500">TECHNOVISTA</h1>
            <p className="text-[9px] text-zinc-500 mt-1">COMMAND CONSOLE V1.0.0</p>
          </div>

          <div className="operator-profile border border-zinc-800 p-3.5 rounded bg-zinc-900/40 text-[10px] space-y-1">
            <div className="text-zinc-500">ACTIVE OPERATOR:</div>
            <div className="font-bold text-zinc-300 truncate">{admin?.name || 'ADMIN'}</div>
            <div className="text-[9px] text-amber-500 uppercase tracking-widest font-semibold">{admin?.role || 'operator'}</div>
          </div>

          {/* Nav Tabs */}
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible py-2 md:py-0 border-b md:border-b-0 border-zinc-800">
            <button
              onClick={() => setActiveTab('events')}
              className={`flex-shrink-0 text-left px-3 py-2.5 rounded text-xs transition font-semibold w-full ${
                activeTab === 'events'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/35'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              ✦ EVENT MANAGER
            </button>
            <button
              onClick={() => setActiveTab('sponsors')}
              className={`flex-shrink-0 text-left px-3 py-2.5 rounded text-xs transition font-semibold w-full ${
                activeTab === 'sponsors'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/35'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              ✦ SPONSOR MATRIX
            </button>
            <button
              onClick={() => setActiveTab('registrations')}
              className={`flex-shrink-0 text-left px-3 py-2.5 rounded text-xs transition font-semibold w-full ${
                activeTab === 'registrations'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/35'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              ✦ REGISTRATIONS
            </button>
          </nav>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/')}
            className="w-full text-center border border-zinc-800 hover:bg-zinc-900/60 py-2.5 rounded text-[10px] text-zinc-400 transition"
          >
            VIEW SITE HOME
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-red-950/30 border border-red-900/40 text-red-400 hover:bg-red-950/50 active:scale-[0.98] py-2.5 rounded text-[10px] tracking-wider transition"
          >
            DISCONNECT CORE
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 bg-[#050507] overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'events' && <EventManager />}
          {activeTab === 'sponsors' && <SponsorManager />}
          {activeTab === 'registrations' && <RegistrationViewer />}
        </div>
      </main>
    </div>
  );
}
