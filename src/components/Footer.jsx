import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Footer.css';

const Footer = () => {
  const { navigate, setActiveCategory, setSearchFilter, setSearchQuery } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleNavClick = (category) => {
    setActiveCategory(category);
    setSearchFilter('');
    setSearchQuery('');
    if (category === 'home') {
      navigate('home');
    } else {
      navigate('list');
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError('');
    
    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        
        {/* Top footer grid */}
        <div className="footer-grid">
          
          {/* Col 1: Logo & About */}
          <div className="footer-col brand-col">
            <div className="footer-logo" onClick={() => handleNavClick('home')}>
              <div className="footer-logo-badge">P</div>
              <span className="footer-logo-text">Pages & Co.</span>
            </div>
            <p className="footer-desc">
              An independent bookshop for readers who like to take their time. Open since 1998.
            </p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">In</a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X">X</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">f</a>
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div className="footer-col">
            <h5 className="footer-col-title">SHOP</h5>
            <ul className="footer-links">
              <li><button onClick={() => handleNavClick('all')}>New arrivals</button></li>
              <li><button onClick={() => handleNavClick('all')}>Bestsellers</button></li>
              <li><button onClick={() => handleNavClick('fiction')}>Fiction</button></li>
              <li><button onClick={() => handleNavClick('children')}>Children</button></li>
              <li><button onClick={() => handleNavClick('all')}>Gift cards</button></li>
            </ul>
          </div>

          {/* Col 3: About Links */}
          <div className="footer-col">
            <h5 className="footer-col-title">ABOUT</h5>
            <ul className="footer-links">
              <li><a href="#/about">Our story</a></li>
              <li><a href="#/events">Events</a></li>
              <li><a href="#/shop">Visit the shop</a></li>
              <li><a href="#/journal">Journal</a></li>
            </ul>
          </div>

          {/* Col 4: Help Links */}
          <div className="footer-col">
            <h5 className="footer-col-title">HELP</h5>
            <ul className="footer-links">
              <li><a href="#/shipping">Shipping</a></li>
              <li><a href="#/returns">Returns</a></li>
              <li><a href="#/faq">FAQ</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div className="footer-col newsletter-col">
            <h5 className="footer-col-title">THE READING ROOM</h5>
            <p className="newsletter-desc">
              One handpicked recommendation in your inbox each week.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-input-wrapper">
                <input
                  type="text"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className="newsletter-input"
                  aria-label="Newsletter email input"
                />
                <button type="submit" className="newsletter-submit">Join</button>
              </div>
              
              {/* Validation Status message */}
              {error && <span className="newsletter-status-error">{error}</span>}
              {subscribed && (
                <span className="newsletter-status-success animate-fade">
                  ✓ Successfully subscribed! Check your inbox soon.
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom dividing border & metadata row */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © 2026 Pages & Co. · <a href="#/privacy">Privacy</a> · <a href="#/terms">Terms</a>
          </p>
          <p className="shipping-banner-text">
            Free shipping on orders over $35
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
