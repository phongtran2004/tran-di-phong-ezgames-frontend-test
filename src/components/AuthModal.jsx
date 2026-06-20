import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './AuthModal.css';

const AuthModal = () => {
  const { authModalOpen, setAuthModalOpen, login } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Check basic validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError('Email address is required.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (isRegister) {
      // Simulate registration
      alert('Account registration simulated successfully! You can now log in.');
      setIsRegister(false);
      setPassword('');
    } else {
      // Simulate successful login
      login(email);
      // Reset inputs
      setEmail('');
      setPassword('');
    }
  };

  const handleClose = () => {
    setAuthModalOpen(false);
    setIsRegister(false);
    setError('');
  };

  return (
    <div className="auth-overlay animate-fade" onClick={handleClose}>
      <div 
        className="auth-modal-card animate-slideup" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top actions */}
        <button className="auth-close-btn" onClick={handleClose} aria-label="Close authentication modal">
          ×
        </button>

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-badge">P</div>
        </div>

        {/* Heading */}
        <h3 className="auth-title">
          {isRegister ? 'Create an account' : 'Welcome back'}
        </h3>
        <p className="auth-subtitle">
          {isRegister 
            ? 'Sign up to start saving your favorites and tracking orders.' 
            : 'Sign in to access your bag, orders and wishlist.'
          }
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error-banner">{error}</div>}

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-email">EMAIL</label>
            <input
              id="auth-email"
              type="text"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="auth-input"
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-password">PASSWORD</label>
            <input
              id="auth-password"
              type="password"
              placeholder={isRegister ? 'Choose a strong password' : '••••••••'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="auth-input"
            />
          </div>

          <button type="submit" className="btn-primary auth-submit-btn">
            {isRegister ? 'Register' : 'Sign in'}
          </button>
        </form>

        {/* Toggle option link */}
        <div className="auth-toggle-link">
          {isRegister ? (
            <span>
              Already have an account?{' '}
              <button className="toggle-action" onClick={() => { setIsRegister(false); setError(''); }}>
                Sign in
              </button>
            </span>
          ) : (
            <span>
              New here?{' '}
              <button className="toggle-action" onClick={() => { setIsRegister(true); setError(''); }}>
                Create an account
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

export default AuthModal;
