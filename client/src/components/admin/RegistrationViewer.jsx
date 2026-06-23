import { useState, useEffect } from 'react';
import { fetchRegistrations, exportRegistrations } from '../../services/api';
import { useEvents } from '../../context/EventContext';

export default function RegistrationViewer() {
  const { events } = useEvents();
  const [registrations, setRegistrations] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadRegistrations = async (eventId) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchRegistrations(eventId);
      setRegistrations(data);
    } catch (err) {
      setError('Failed to download registration logs.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegistrations(selectedEventId);
  }, [selectedEventId]);

  const handleExport = async () => {
    try {
      const { data } = await exportRegistrations(selectedEventId);
      const blob = new Blob([data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      
      const eventName = selectedEventId 
        ? events.find(e => e._id === selectedEventId)?.title || 'event'
        : 'all_events';
        
      a.download = `technovista_registrations_${eventName.toLowerCase()}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('CSV transmission export failed.');
      console.error(err);
    }
  };

  return (
    <div className="registration-viewer font-mono">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-lg font-bold text-amber-400 tracking-wider">REGISTRATION LOGS</h2>
          <p className="text-[10px] text-zinc-500">MONITOR ACTIVE STUDENT REGISTRATION SIGNALS</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Filter Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-zinc-400">EVENT_ID:</span>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-xs px-3 py-2 rounded focus:outline-none focus:border-amber-500 text-white"
            >
              <option value="">ALL PLANETS (EVENTS)</option>
              {events.map((event) => (
                <option key={event._id} value={event._id}>
                  {event.planet.toUpperCase()} — {event.title}
                </option>
              ))}
            </select>
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            disabled={registrations.length === 0}
            className="bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white px-4 py-2 rounded text-xs font-bold transition disabled:opacity-40 disabled:pointer-events-none"
          >
            📥 EXPORT CSV DATA
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 border border-red-500/25 bg-red-950/20 text-red-400 text-xs rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-zinc-500 text-xs">
          SYNCING SENSOR READINGS...
        </div>
      ) : registrations.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-zinc-800 rounded text-zinc-600 text-xs">
          NO SIGNAL RESPONSES ACQUIRED IN THIS CORE.
        </div>
      ) : (
        <div className="overflow-x-auto border border-zinc-800 rounded">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-zinc-950/65 border-b border-zinc-800 text-zinc-400">
                <th className="p-4 font-semibold">NAME</th>
                <th className="p-4 font-semibold">EMAIL</th>
                <th className="p-4 font-semibold">PHONE</th>
                <th className="p-4 font-semibold">COLLEGE</th>
                <th className="p-4 font-semibold">BRANCH & YEAR</th>
                <th className="p-4 font-semibold">EVENT</th>
                <th className="p-4 font-semibold">TIMESTAMP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 bg-zinc-900/10">
              {registrations.map((reg) => (
                <tr key={reg._id} className="hover:bg-zinc-800/20 text-zinc-300">
                  <td className="p-4 font-semibold text-white">{reg.name}</td>
                  <td className="p-4">{reg.email}</td>
                  <td className="p-4">{reg.phone}</td>
                  <td className="p-4">{reg.college}</td>
                  <td className="p-4">
                    {reg.branch} / <span className="text-amber-500/80">{reg.year}</span>
                  </td>
                  <td className="p-4">
                    <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded text-[10px] border border-amber-500/20 font-bold">
                      {reg.eventId?.title || 'Unknown'}
                    </span>
                  </td>
                  <td className="p-4 text-[10px] text-zinc-500">
                    {new Date(reg.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
