import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { registerForEvent } from '../services/api';

export default function RegistrationModal({ event, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    branch: '',
    year: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email required';
    if (!formData.phone.match(/^[0-9]{10}$/)) newErrors.phone = 'Valid 10-digit number required';
    if (!formData.college.trim()) newErrors.college = 'College is required';
    if (!formData.branch.trim()) newErrors.branch = 'Branch is required';
    if (!formData.year) newErrors.year = 'Year is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      await registerForEvent({ ...formData, eventId: event._id });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({ name: '', email: '', phone: '', college: '', branch: '', year: '' });
      }, 3000);
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="registration-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="registration-modal"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {success ? (
            <motion.div
              className="registration-success"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <div className="success-icon">🚀</div>
              <h3>Mission Registered!</h3>
              <p>You've successfully registered for {event?.title}.</p>
              <p className="success-sub">Prepare for launch, astronaut!</p>
            </motion.div>
          ) : (
            <>
              <button className="modal-close" onClick={onClose}>✕</button>
              <div className="modal-header">
                <h3>🛸 Mission Registration</h3>
                <p className="modal-event-name">{event?.title}</p>
              </div>

              <form onSubmit={handleSubmit} className="registration-form">
                {submitError && (
                  <div className="form-error-banner">{submitError}</div>
                )}

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Enter your full name"
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder="your@email.com"
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      placeholder="10-digit number"
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>College</label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={handleChange('college')}
                    placeholder="Your college name"
                    className={errors.college ? 'input-error' : ''}
                  />
                  {errors.college && <span className="field-error">{errors.college}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Branch</label>
                    <input
                      type="text"
                      value={formData.branch}
                      onChange={handleChange('branch')}
                      placeholder="e.g. CSE, ECE"
                      className={errors.branch ? 'input-error' : ''}
                    />
                    {errors.branch && <span className="field-error">{errors.branch}</span>}
                  </div>
                  <div className="form-group">
                    <label>Year</label>
                    <select
                      value={formData.year}
                      onChange={handleChange('year')}
                      className={errors.year ? 'input-error' : ''}
                    >
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                    {errors.year && <span className="field-error">{errors.year}</span>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={submitting}
                >
                  {submitting ? (
                    <span className="btn-loading">Transmitting...</span>
                  ) : (
                    '🚀 Launch Registration'
                  )}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
