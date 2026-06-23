import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import siteConfig from '../../data/siteConfig';
import { statsData } from '../../data/statsData';

/* ═══════════════════════════════════════════════════════════
   HERO SECTION - Cinematic Title on Sun
   ═══════════════════════════════════════════════════════════ */
export function HeroSection({ onLaunch }) {
  return (
    <motion.div
      className="hero-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 2 }}
    >
      <div className="hero-logos">
        <div className="logo-placeholder">VNR VJIET</div>
        <div className="logo-placeholder">DS DEPT</div>
      </div>

      <motion.div
        className="hero-content"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3, duration: 1.5 }}
      >
        <h1 className="hero-title">
          <span className="title-glow">{siteConfig.festName}</span>
        </h1>
        <p className="hero-subtitle">{siteConfig.subtitle}</p>
        <p className="hero-dates">{siteConfig.dates}</p>

        <motion.button
          className="launch-btn"
          onClick={onLaunch}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(244,197,66,0.5)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 1 }}
        >
          <span className="launch-icon">🚀</span>
          <span>LAUNCH MISSION</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HIGHLIGHTS SECTION - Floating Holographic Cards
   ═══════════════════════════════════════════════════════════ */
export function HighlightsSection() {
  return (
    <section className="highlights-section" id="highlights">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="title-accent">Mission</span> Highlights
      </motion.h2>

      <div className="highlights-grid">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.id}
            className="highlight-card"
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.7 }}
            whileHover={{
              y: -10,
              rotateY: 5,
              boxShadow: '0 20px 60px rgba(244,197,66,0.2)',
            }}
          >
            <span className="highlight-icon">{stat.icon}</span>
            <span className="highlight-value">{stat.value}</span>
            <span className="highlight-label">{stat.label}</span>
            <span className="highlight-desc">{stat.description}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT SECTION - Command Center Panel
   ═══════════════════════════════════════════════════════════ */
export function AboutSection() {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);
  const fullText = siteConfig.description;

  return (
    <section className="about-section" id="about">
      <motion.div
        className="command-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        onViewportEnter={() => {
          if (!started) {
            setStarted(true);
            let i = 0;
            const interval = setInterval(() => {
              setDisplayText(fullText.slice(0, i + 1));
              i++;
              if (i >= fullText.length) clearInterval(interval);
            }, 15);
          }
        }}
      >
        <div className="command-header">
          <div className="command-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <span className="command-label">MISSION_BRIEFING.log</span>
        </div>
        <div className="command-body">
          <h2 className="about-title">
            <span className="title-accent">About</span> TechnoVista
          </h2>
          <p className="about-text">
            {displayText}
            <span className="cursor-blink">|</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   REGISTRATION GATEWAY - Space Station
   ═══════════════════════════════════════════════════════════ */
export function RegistrationGateway({ onEnter }) {
  return (
    <section className="gateway-section" id="gateway">
      <motion.div
        className="gateway-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="gateway-frame">
          <motion.div
            className="gateway-door gateway-door-left"
            initial={{ x: 0 }}
            whileInView={{ x: '-5%' }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.5 }}
          />
          <motion.div
            className="gateway-door gateway-door-right"
            initial={{ x: 0 }}
            whileInView={{ x: '5%' }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.5 }}
          />
        </div>

        <motion.div
          className="gateway-content"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <h2 className="gateway-title">
            Ready to Explore the<br />
            <span className="title-accent">TechnoVista Galaxy?</span>
          </h2>
          <motion.button
            className="gateway-btn"
            onClick={onEnter}
            whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(244,197,66,0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            ✦ ENTER THE SOLAR SYSTEM
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TIMELINE SECTION - Constellation Style
   ═══════════════════════════════════════════════════════════ */
export function TimelineSection({ schedule }) {
  return (
    <section className="timeline-section" id="timeline">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="title-accent">Mission</span> Timeline
      </motion.h2>

      <div className="timeline-container">
        {schedule.days.map((day, dayIndex) => (
          <motion.div
            key={day.day}
            className="timeline-day"
            initial={{ opacity: 0, x: dayIndex % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: dayIndex * 0.2, duration: 0.7 }}
          >
            <div className="day-header">
              <div className="day-star">✦</div>
              <h3 className="day-label">{day.label}</h3>
              <span className="day-date">{day.date}</span>
            </div>

            <div className="day-events">
              {day.events.map((event, eventIndex) => (
                <motion.div
                  key={eventIndex}
                  className="timeline-event"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: dayIndex * 0.2 + eventIndex * 0.1, duration: 0.5 }}
                >
                  <div className="event-connector">
                    <div className="connector-star">⬡</div>
                    <div className="connector-line" />
                  </div>
                  <div className="timeline-event-card">
                    <span className="event-planet-tag">{event.planet}</span>
                    <h4>{event.title}</h4>
                    <span className="event-time">{event.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPONSORS SECTION - Floating Satellites
   ═══════════════════════════════════════════════════════════ */
export function SponsorsSection({ sponsors = [] }) {
  const tierOrder = { title: 0, gold: 1, silver: 2, bronze: 3 };
  const sorted = [...sponsors].sort((a, b) => (tierOrder[a.tier] || 4) - (tierOrder[b.tier] || 4));

  return (
    <section className="sponsors-section" id="sponsors">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="title-accent">Mission</span> Partners
      </motion.h2>

      <div className="sponsors-orbit">
        {sorted.map((sponsor, index) => (
          <motion.div
            key={sponsor._id || index}
            className={`sponsor-satellite tier-${sponsor.tier}`}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.1, y: -5 }}
          >
            <div className="sponsor-logo-wrap">
              {sponsor.logo ? (
                <img src={sponsor.logo} alt={sponsor.sponsorName} />
              ) : (
                <span className="sponsor-placeholder">{sponsor.sponsorName?.[0]}</span>
              )}
            </div>
            <span className="sponsor-name">{sponsor.sponsorName}</span>
            <span className="sponsor-tier">{sponsor.tier}</span>
          </motion.div>
        ))}
      </div>

      {sponsors.length === 0 && (
        <p className="sponsors-coming">Sponsor satellites incoming... Stay tuned!</p>
      )}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER - Mission Control
   ═══════════════════════════════════════════════════════════ */
export function FooterSection() {
  return (
    <footer className="footer-section" id="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4 className="footer-brand">{siteConfig.festName}</h4>
          <p className="footer-tagline">{siteConfig.subtitle}</p>
          <p className="footer-dept">{siteConfig.department}</p>
          <p className="footer-college">{siteConfig.collegeShort}</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#highlights">Highlights</a>
          <a href="#about">About</a>
          <a href="#timeline">Timeline</a>
          <a href="#sponsors">Sponsors</a>
        </div>

        <div className="footer-col">
          <h4>Contact Mission Control</h4>
          <p>📧 {siteConfig.contact.email}</p>
          <p>📞 {siteConfig.contact.phone}</p>
          <p>📍 {siteConfig.contact.address}</p>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <div className="social-links">
            {Object.entries(siteConfig.socialLinks).map(([platform, url]) => (
              <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="social-link">
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-line" />
        <p>© 2026 {siteConfig.festName} | {siteConfig.department} | {siteConfig.collegeShort}</p>
        <p className="footer-tagline-sm">Exploring the Galaxy of Innovation 🚀</p>
      </div>
    </footer>
  );
}
