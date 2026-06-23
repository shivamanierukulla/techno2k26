import { useState, useEffect } from 'react';
import { fetchAllEvents, createEvent, updateEvent, deleteEvent } from '../../services/api';
import { planetConfigs } from '../../data/eventsData';

export default function EventManager() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    planet: 'Mercury',
    description: '',
    date: '',
    time: '',
    venue: '',
    teamSize: 'Individual',
    prizePool: '',
    eligibility: 'All college students',
    day: 1,
    order: 1,
    isActive: true,
    rulesString: '',
    coordinators: [{ name: '', phone: '', email: '' }]
  });

  const loadEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchAllEvents();
      setEvents(data);
    } catch (err) {
      setError('Failed to fetch all events from the server database.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleOpenAdd = () => {
    setEditingEvent(null);
    setFormData({
      title: '',
      planet: 'Mercury',
      description: '',
      date: '',
      time: '',
      venue: '',
      teamSize: 'Individual',
      prizePool: '',
      eligibility: 'All college students',
      day: 1,
      order: 1,
      isActive: true,
      rulesString: '',
      coordinators: [{ name: '', phone: '', email: '' }]
    });
    setFormOpen(true);
  };

  const handleOpenEdit = (evt) => {
    setEditingEvent(evt);
    setFormData({
      title: evt.title,
      planet: evt.planet,
      description: evt.description,
      date: evt.date || '',
      time: evt.time || '',
      venue: evt.venue || '',
      teamSize: evt.teamSize || 'Individual',
      prizePool: evt.prizePool || '',
      eligibility: evt.eligibility || 'All college students',
      day: evt.day || 1,
      order: evt.order || 1,
      isActive: evt.isActive !== false,
      rulesString: evt.rules ? evt.rules.join('\n') : '',
      coordinators: evt.coordinators && evt.coordinators.length > 0
        ? evt.coordinators.map(c => ({ name: c.name || '', phone: c.phone || '', email: c.email || '' }))
        : [{ name: '', phone: '', email: '' }]
    });
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingEvent(null);
  };

  const handleCoordChange = (index, field, value) => {
    const coords = [...formData.coordinators];
    coords[index][field] = value;
    setFormData({ ...formData, coordinators: coords });
  };

  const addCoordinator = () => {
    setFormData({
      ...formData,
      coordinators: [...formData.coordinators, { name: '', phone: '', email: '' }]
    });
  };

  const removeCoordinator = (index) => {
    const coords = formData.coordinators.filter((_, i) => i !== index);
    setFormData({ ...formData, coordinators: coords });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return alert('Event Title is required.');

    // Format rules and coordinators
    const rules = formData.rulesString
      .split('\n')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    const coordinators = formData.coordinators
      .filter(c => c.name.trim() !== '');

    const payload = {
      ...formData,
      rules,
      coordinators
    };

    delete payload.rulesString;

    try {
      if (editingEvent) {
        await updateEvent(editingEvent._id, payload);
      } else {
        await createEvent(payload);
      }
      loadEvents();
      handleCloseForm();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving event.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirm termination. Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      loadEvents();
    } catch (err) {
      alert('Failed to delete event.');
    }
  };

  return (
    <div className="event-manager font-mono">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-lg font-bold text-amber-400 tracking-wider">EVENT MATRIX</h2>
          <p className="text-[10px] text-zinc-500">MANAGE GALACTIC EVENT CORES</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-black px-4 py-2 rounded text-xs font-bold transition"
        >
          ✦ ADD EVENT
        </button>
      </div>

      {error && (
        <div className="p-3 border border-red-500/25 bg-red-950/20 text-red-400 text-xs rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-zinc-500 text-xs">
          FETCHING STELLAR LOGS...
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-zinc-800 rounded text-zinc-600 text-xs">
          NO EVENTS CURRENTLY CONFIGURED IN THE SYSTEMS.
        </div>
      ) : (
        <div className="overflow-x-auto border border-zinc-800 rounded">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-zinc-950/65 border-b border-zinc-800 text-zinc-400">
                <th className="p-4 font-semibold">EVENT TITLE</th>
                <th className="p-4 font-semibold">PLANET MAP</th>
                <th className="p-4 font-semibold">DAY & ORDER</th>
                <th className="p-4 font-semibold">PRIZE POOL</th>
                <th className="p-4 font-semibold">TEAM SIZE</th>
                <th className="p-4 font-semibold">STATUS</th>
                <th className="p-4 font-semibold text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 bg-zinc-900/10">
              {events.map((evt) => (
                <tr key={evt._id} className={`hover:bg-zinc-800/20 text-zinc-300 ${!evt.isActive ? 'opacity-50' : ''}`}>
                  <td className="p-4 font-semibold text-white">
                    {evt.title}
                  </td>
                  <td className="p-4">
                    <span 
                      className="px-2 py-0.5 rounded text-[10px] font-bold border"
                      style={{ 
                        color: planetConfigs[evt.planet]?.color || '#ffffff',
                        borderColor: `${planetConfigs[evt.planet]?.color || '#ffffff'}33`,
                        background: `${planetConfigs[evt.planet]?.color || '#ffffff'}0d`
                      }}
                    >
                      🚀 {evt.planet}
                    </span>
                  </td>
                  <td className="p-4">
                    Day {evt.day} <span className="text-zinc-500">(Order: {evt.order})</span>
                  </td>
                  <td className="p-4 font-semibold text-emerald-400">{evt.prizePool || 'N/A'}</td>
                  <td className="p-4">{evt.teamSize || 'Individual'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      evt.isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {evt.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <button
                      onClick={() => handleOpenEdit(evt)}
                      className="border border-zinc-700 hover:bg-zinc-800/40 px-3 py-1 rounded transition text-zinc-400"
                    >
                      EDIT
                    </button>
                    <button
                      onClick={() => handleDelete(evt._id)}
                      className="border border-red-950/80 hover:bg-red-950/20 text-red-400 px-3 py-1 rounded transition"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Editor Overlay Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl p-6 border border-zinc-800 bg-zinc-950 rounded-lg relative my-8">
            <button
              onClick={handleCloseForm}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-sm font-bold text-amber-400 tracking-wider mb-6">
              {editingEvent ? 'UPDATE STELLAR DATA CORE' : 'INITIALIZE NEW STELLAR CORE'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">EVENT TITLE</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="e.g. CodeSprint"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">PLANET SYSTEM MAPPING</label>
                  <select
                    value={formData.planet}
                    onChange={(e) => setFormData({ ...formData, planet: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  >
                    {Object.keys(planetConfigs).map((pname) => (
                      <option key={pname} value={pname}>
                        {pname.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">MISSION LOG DETAILS</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500 h-20"
                  placeholder="Enter detailed description of the event..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">DATE</label>
                  <input
                    type="text"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="31 July 2026"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">TIME SCHEDULE</label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="10:00 AM - 1:00 PM"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">VENUE SECTOR</label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="Lab 1, Block A"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-[10px] text-zinc-400">ELIGIBILITY</label>
                  <input
                    type="text"
                    value={formData.eligibility}
                    onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="All college students"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">PRIZE POOL</label>
                  <input
                    type="text"
                    value={formData.prizePool}
                    onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="₹8,000"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">TEAM SIZE</label>
                  <input
                    type="text"
                    value={formData.teamSize}
                    onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                    placeholder="Individual or 2-3 members"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">SCHEDULE DAY</label>
                  <input
                    type="number"
                    min="1"
                    max="3"
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-zinc-400">RENDER ORDER</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                    className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="h-4 w-4 rounded border-zinc-800 bg-black text-amber-500 focus:ring-0 focus:ring-offset-0"
                  />
                  <label htmlFor="isActive" className="text-[10px] text-zinc-300 select-none">
                    ACTIVE IN GALAXY VIEW
                  </label>
                </div>
              </div>

              {/* Rules List */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">RULES (ONE RULE PER LINE)</label>
                <textarea
                  value={formData.rulesString}
                  onChange={(e) => setFormData({ ...formData, rulesString: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500 h-20"
                  placeholder="Rule 1&#10;Rule 2&#10;Rule 3..."
                />
              </div>

              {/* Coordinators */}
              <div className="border border-zinc-800 p-4 rounded-lg space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-amber-400 font-bold">EVENT COORDINATORS</span>
                  <button
                    type="button"
                    onClick={addCoordinator}
                    className="border border-zinc-700 text-zinc-300 hover:bg-zinc-800/40 px-3 py-1 rounded text-[10px]"
                  >
                    + ADD COORDINATOR
                  </button>
                </div>

                {formData.coordinators.map((coord, idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end border-b border-zinc-900 pb-3 last:border-0 last:pb-0">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] text-zinc-500">NAME</label>
                      <input
                        type="text"
                        value={coord.name}
                        onChange={(e) => handleCoordChange(idx, 'name', e.target.value)}
                        className="px-2 py-1 border border-zinc-800 bg-black rounded text-white"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] text-zinc-500">PHONE</label>
                      <input
                        type="tel"
                        value={coord.phone}
                        onChange={(e) => handleCoordChange(idx, 'phone', e.target.value)}
                        className="px-2 py-1 border border-zinc-800 bg-black rounded text-white"
                        placeholder="9876543210"
                      />
                    </div>
                    <div className="flex gap-2 items-center">
                      <div className="flex flex-col gap-1 flex-grow">
                        <label className="text-[9px] text-zinc-500">EMAIL</label>
                        <input
                          type="email"
                          value={coord.email}
                          onChange={(e) => handleCoordChange(idx, 'email', e.target.value)}
                          className="px-2 py-1 border border-zinc-800 bg-black rounded text-white"
                          placeholder="john@example.com"
                        />
                      </div>
                      {formData.coordinators.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeCoordinator(idx)}
                          className="text-red-400 hover:text-red-500 font-bold pt-4 px-1"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black py-2.5 rounded font-bold tracking-wider mt-4"
              >
                {editingEvent ? 'COMMIT CORE LOGS' : 'LAUNCH CODE CORE'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
