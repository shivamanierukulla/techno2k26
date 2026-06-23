import { useState, useEffect } from 'react';
import { fetchSponsors, createSponsor, updateSponsor, deleteSponsor } from '../../services/api';

export default function SponsorManager() {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState(null);

  const [formData, setFormData] = useState({
    sponsorName: '',
    website: '',
    tier: 'bronze',
    logo: ''
  });

  const loadSponsors = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchSponsors();
      setSponsors(data);
    } catch (err) {
      setError('Failed to fetch sponsors.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSponsors();
  }, []);

  const handleOpenAdd = () => {
    setEditingSponsor(null);
    setFormData({ sponsorName: '', website: '', tier: 'bronze', logo: '' });
    setFormOpen(true);
  };

  const handleOpenEdit = (sponsor) => {
    setEditingSponsor(sponsor);
    setFormData({
      sponsorName: sponsor.sponsorName,
      website: sponsor.website || '',
      tier: sponsor.tier,
      logo: sponsor.logo || ''
    });
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingSponsor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.sponsorName.trim()) {
      return alert('Sponsor Name is required');
    }

    try {
      if (editingSponsor) {
        await updateSponsor(editingSponsor._id, formData);
      } else {
        await createSponsor(formData);
      }
      loadSponsors();
      handleCloseForm();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving sponsor data.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to terminate this sponsor satellite connection?')) return;
    try {
      await deleteSponsor(id);
      loadSponsors();
    } catch (err) {
      alert('Failed to delete sponsor.');
    }
  };

  return (
    <div className="sponsor-manager font-mono">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-lg font-bold text-amber-400 tracking-wider">SPONSOR MATRIX</h2>
          <p className="text-[10px] text-zinc-500">MANAGE ORBITING SPONSOR SATELLITES</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-black px-4 py-2 rounded text-xs font-bold transition"
        >
          ✦ ADD SPONSOR
        </button>
      </div>

      {error && (
        <div className="p-3 border border-red-500/25 bg-red-950/20 text-red-400 text-xs rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-zinc-500 text-xs">
          SYNCING SATELLITE CHANNELS...
        </div>
      ) : sponsors.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-zinc-800 rounded text-zinc-600 text-xs">
          NO SPONSORS REGISTERED IN THIS GALAXY YET.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor._id}
              className="p-5 border border-zinc-800 bg-zinc-900/10 rounded relative flex flex-col justify-between"
            >
              <div>
                <span className={`absolute top-4 right-4 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                  sponsor.tier === 'title' ? 'border-amber-500 bg-amber-500/10 text-amber-400 font-bold' :
                  sponsor.tier === 'gold' ? 'border-yellow-400/40 bg-yellow-400/5 text-yellow-400' :
                  sponsor.tier === 'silver' ? 'border-zinc-400/40 bg-zinc-400/5 text-zinc-300' :
                  'border-orange-400/30 bg-orange-400/5 text-orange-400'
                }`}>
                  {sponsor.tier}
                </span>

                <h3 className="font-bold text-white text-sm mb-1">{sponsor.sponsorName}</h3>
                
                {sponsor.website && (
                  <a
                    href={sponsor.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-zinc-500 hover:text-amber-500 transition block truncate mb-4"
                  >
                    🔗 {sponsor.website}
                  </a>
                )}

                {sponsor.logo ? (
                  <img src={sponsor.logo} alt="Sponsor Logo" className="h-10 object-contain mb-4 rounded opacity-80" />
                ) : (
                  <div className="h-10 flex items-center justify-center border border-zinc-800/80 rounded bg-black/30 mb-4 text-[10px] text-zinc-600">
                    NO LOGO DETECTED
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-2 pt-3 border-t border-zinc-800/40 text-[10px]">
                <button
                  onClick={() => handleOpenEdit(sponsor)}
                  className="flex-1 border border-zinc-700 hover:bg-zinc-800/40 py-1.5 rounded transition text-zinc-400 text-center"
                >
                  EDIT
                </button>
                <button
                  onClick={() => handleDelete(sponsor._id)}
                  className="flex-1 border border-red-950/80 hover:bg-red-950/20 text-red-400 py-1.5 rounded transition text-center"
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Dialog Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md p-6 border border-zinc-800 bg-zinc-950 rounded-lg relative">
            <button
              onClick={handleCloseForm}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-sm font-bold text-amber-400 tracking-wider mb-6">
              {editingSponsor ? 'UPDATE SPONSOR DATA' : 'LAUNCH NEW SPONSOR SATELLITE'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">SPONSOR NAME</label>
                <input
                  type="text"
                  value={formData.sponsorName}
                  onChange={(e) => setFormData({ ...formData, sponsorName: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  placeholder="e.g. Acme Tech Inc."
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">WEBSITE URL</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  placeholder="https://example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">SPONSORSHIP TIER</label>
                <select
                  value={formData.tier}
                  onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="title">TITLE PARTNER</option>
                  <option value="gold">GOLD TIER</option>
                  <option value="silver">SILVER TIER</option>
                  <option value="bronze">BRONZE TIER</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400">LOGO URL</label>
                <input
                  type="text"
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  className="px-3 py-2 border border-zinc-800 bg-black rounded text-white focus:outline-none focus:border-amber-500"
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black py-2.5 rounded font-bold tracking-wider mt-4"
              >
                {editingSponsor ? 'COMMIT CHANGES' : 'LAUNCH LINK'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
