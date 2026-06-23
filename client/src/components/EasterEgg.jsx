import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { easterEggFacts } from '../data/statsData';

export default function EasterEgg() {
  const [fact, setFact] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleClick = (e) => {
      // 5% chance on any background click
      if (Math.random() < 0.05 && !e.target.closest('button, a, input, .event-panel, .registration-modal, .modal, nav')) {
        const randomFact = easterEggFacts[Math.floor(Math.random() * easterEggFacts.length)];
        setPosition({ x: e.clientX, y: e.clientY });
        setFact(randomFact);
        setTimeout(() => setFact(null), 5000);
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <AnimatePresence>
      {fact && (
        <motion.div
          className="easter-egg"
          style={{
            left: Math.min(position.x, window.innerWidth - 320),
            top: Math.min(position.y - 10, window.innerHeight - 120),
          }}
          initial={{ opacity: 0, scale: 0.5, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -10 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <span className="easter-star">✦</span>
          <p>{fact}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
