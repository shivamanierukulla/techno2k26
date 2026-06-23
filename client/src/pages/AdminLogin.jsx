import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import StarField from '../components/three/StarField';
import Nebula from '../components/three/Nebula';
import { Canvas } from '@react-three/fiber';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setError('Please enter all authentication codes.');
    }

    setSubmitting(true);
    setError('');

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Decryption failed. Invalid security code.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page bg-black text-white h-screen w-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Starfield */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas gl={{ antialias: true }} style={{ background: '#010103' }}>
          <StarField />
          <Nebula />
        </Canvas>
      </div>

      {/* Main Login Interface */}
      <motion.div
        className="login-card z-10 w-full max-w-md p-8 border border-amber-500/20 bg-black/75 backdrop-blur-lg rounded-lg shadow-2xl relative"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-500"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-500"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-500"></div>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold tracking-[0.25em] text-amber-400 font-mono">COMMAND CENTER PORTAL</h2>
          <p className="text-[10px] text-zinc-500 font-mono mt-1">RESTRICTED ZONE // ACCESS BY AUTH CODE ONLY</p>
        </div>

        {error && (
          <motion.div
            className="error-banner mb-6 p-3 border border-red-500/35 bg-red-950/20 text-red-400 rounded text-xs font-mono"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ⚠️ ERROR: {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="form-group flex flex-col gap-2">
            <label className="text-[10px] text-zinc-400 tracking-wider font-mono">ADMIN IDENTITY EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 border border-zinc-800 bg-zinc-950/60 rounded text-sm text-white font-mono focus:outline-none focus:border-amber-500 transition"
              placeholder="operator@technovista.com"
              required
            />
          </div>

          <div className="form-group flex flex-col gap-2">
            <label className="text-[10px] text-zinc-400 tracking-wider font-mono">SECURITY PASSCODE</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3 border border-zinc-800 bg-zinc-950/60 rounded text-sm text-white font-mono focus:outline-none focus:border-amber-500 transition"
              placeholder="••••••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] py-3 rounded text-sm font-bold tracking-widest text-black font-mono shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition disabled:opacity-50"
          >
            {submitting ? 'DECRYPTING SIGNATURE...' : 'AUTHENTICATE SIGNATURE'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            type="button" 
            onClick={() => navigate('/')} 
            className="text-[10px] text-zinc-500 hover:text-amber-500 font-mono transition"
          >
            &lt; Return to Galactic Operations Page
          </button>
        </div>
      </motion.div>
    </div>
  );
}
