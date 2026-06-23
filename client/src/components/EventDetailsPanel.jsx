import { motion, AnimatePresence } from 'framer-motion';

export default function EventDetailsPanel({ event, onClose, onRegister }) {
  if (!event) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="event-panel-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="event-panel"
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="panel-header">
            <button className="panel-close" onClick={onClose}>✕</button>
            <div className="panel-planet-badge">{event.planet}</div>
            <h2 className="panel-title">{event.title}</h2>
            <div className="panel-prize">
              <span className="prize-icon">🏆</span>
              <span>{event.prizePool}</span>
            </div>
          </div>

          {/* Content */}
          <div className="panel-content">
            <p className="panel-description">{event.description}</p>

            {/* Info Grid */}
            <div className="panel-info-grid">
              <div className="info-item">
                <span className="info-icon">📅</span>
                <div>
                  <span className="info-label">Date</span>
                  <span className="info-value">{event.date}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">⏰</span>
                <div>
                  <span className="info-label">Time</span>
                  <span className="info-value">{event.time}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <span className="info-label">Venue</span>
                  <span className="info-value">{event.venue}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">👥</span>
                <div>
                  <span className="info-label">Team Size</span>
                  <span className="info-value">{event.teamSize}</span>
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="panel-section">
              <h4>📋 Eligibility</h4>
              <p>{event.eligibility}</p>
            </div>

            {/* Rules */}
            {event.rules && event.rules.length > 0 && (
              <div className="panel-section">
                <h4>⚡ Rules</h4>
                <ul className="rules-list">
                  {event.rules.map((rule, i) => (
                    <li key={i}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Coordinators */}
            {event.coordinators && event.coordinators.length > 0 && (
              <div className="panel-section">
                <h4>👨‍🚀 Coordinators</h4>
                {event.coordinators.map((coord, i) => (
                  <div key={i} className="coordinator-card">
                    <span className="coord-name">{coord.name}</span>
                    {coord.phone && <span className="coord-detail">📞 {coord.phone}</span>}
                    {coord.email && <span className="coord-detail">📧 {coord.email}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Register Button */}
          <div className="panel-footer">
            <button className="register-btn" onClick={() => onRegister(event)}>
              🚀 Register for {event.title}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
