import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeroSection, 
  HighlightsSection, 
  AboutSection, 
  RegistrationGateway, 
  TimelineSection, 
  SponsorsSection, 
  FooterSection 
} from '../components/sections/Sections';
import { fetchSponsors } from '../services/api';
import { scheduleData } from '../data/scheduleData';
import StarField from '../components/three/StarField';
import Nebula from '../components/three/Nebula';
import { Canvas } from '@react-three/fiber';

export default function LandingPage() {
  const navigate = useNavigate();
  const [sponsors, setSponsors] = useState([]);
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [introStep, setIntroStep] = useState(0);

  // Load sponsors
  useEffect(() => {
    const getSponsorsData = async () => {
      try {
        const { data } = await fetchSponsors();
        setSponsors(data);
      } catch (err) {
        console.warn('Sponsors API offline, using fallback empty state:', err.message);
      }
    };
    getSponsorsData();
  }, []);

  // Check if intro has already been played in this session
  useEffect(() => {
    const hasPlayed = sessionStorage.getItem('technovista_intro_played');
    if (hasPlayed) {
      setIsIntroActive(false);
    } else {
      // Intro timeline sequence
      const timers = [
        setTimeout(() => setIntroStep(1), 1500), // Establishing Link
        setTimeout(() => setIntroStep(2), 3500), // Coordinates set
        setTimeout(() => setIntroStep(3), 5500), // Launch button ready
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, []);

  const handleLaunch = () => {
    sessionStorage.setItem('technovista_intro_played', 'true');
    setIsIntroActive(false);
  };

  const handleEnterSolarSystem = () => {
    navigate('/explore');
  };

  return (
    <div className="landing-page-container">
      <AnimatePresence mode="wait">
        {isIntroActive ? (
          <motion.div
            key="intro"
            className="cinematic-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5 } }}
          >
            {/* Ambient Background Starfield */}
            <div className="starfield-bg-canvas">
              <Canvas gl={{ antialias: true }} style={{ background: '#020205' }}>
                <StarField />
                <Nebula />
              </Canvas>
            </div>

            <div className="transmission-panel">
              <AnimatePresence mode="wait">
                {introStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="transmission-text text-amber-500 font-mono"
                  >
                    <span>&gt; INCOMING DEEP SPACE TRANSMISSION...</span>
                  </motion.div>
                )}

                {introStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="transmission-text text-amber-500 font-mono"
                  >
                    <span>&gt; ESTABLISHING QUANTUM COMM LINK [■■■■□□□□]</span>
                  </motion.div>
                )}

                {introStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="transmission-text text-amber-500 font-mono"
                  >
                    <span>&gt; TARGET ACQUIRED: VNR VJIET GALAXY // SECTOR: DATA SCIENCE</span>
                  </motion.div>
                )}

                {introStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="transmission-action font-mono"
                  >
                    <div className="warning-glow mb-4 text-sm text-yellow-500">
                      WARNING: EXTREME COGNITIVE RESONANCE AHEAD
                    </div>
                    <motion.button
                      className="launch-button-intro"
                      onClick={handleLaunch}
                      whileHover={{ scale: 1.08, boxShadow: '0 0 35px rgba(244,197,66,0.6)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      INITIALIZE MISSION
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 1.5 } }}
            className="main-site-content"
          >
            {/* Stars background for the whole page */}
            <div className="starfield-bg-canvas pointer-events-none">
              <Canvas gl={{ antialias: true, powerPreference: 'low-power' }} style={{ background: '#020204' }}>
                <StarField />
              </Canvas>
            </div>

            <HeroSection onLaunch={() => {
              document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
            }} />

            <div className="content-sections-wrapper relative z-10">
              <HighlightsSection />
              
              <AboutSection />
              
              <RegistrationGateway onEnter={handleEnterSolarSystem} />
              
              <TimelineSection schedule={scheduleData} />
              
              <SponsorsSection sponsors={sponsors} />
              
              <FooterSection />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
