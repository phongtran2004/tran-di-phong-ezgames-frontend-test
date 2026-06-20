import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Header.css';

const Header = () => {
  const {
    activePage,
    navigate,
    bagItemsCount,
    searchQuery,
    setSearchQuery,
    handleSearchSubmit,
    setActiveCategory,
    setSortOption,
    setSearchFilter,
    user,
    logout,
    setAuthModalOpen
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleNavClick = (category) => {
    setActiveCategory(category);
    setSearchFilter('');
    setSearchQuery('');
    setSortOption('featured');
    setMobileMenuOpen(false);
    
    if (category === 'home') {
      navigate('home');
    } else {
      navigate('list');
    }
  };

  const onSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const onSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearchSubmit(searchQuery);
      setMobileMenuOpen(false);
    }
  };

  const handleLogoClick = () => {
    setActiveCategory('all');
    setSearchFilter('');
    setSearchQuery('');
    navigate('home');
  };

  return (
    <header className="site-header">
      <div className="container header-container">
        
        {/* Mobile Hamburger Button */}
        <button 
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Logo Section */}
        <div className="header-logo" onClick={handleLogoClick}>
          <div className="logo-badge">P</div>
          <span className="logo-text">Pages & Co.</span>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="desktop-nav">
          <button 
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activePage === 'list' && searchQuery === '' ? 'active' : ''}`}
            onClick={() => handleNavClick('all')}
          >
            Shop All
          </button>
          <button 
            className="nav-link"
            onClick={() => handleNavClick('fiction')}
          >
            Fiction
          </button>
          <button 
            className="nav-link"
            onClick={() => handleNavClick('mystery')}
          >
            Mystery
          </button>
          <button 
            className="nav-link"
            onClick={() => handleNavClick('children')}
          >
            Children
          </button>
          <button 
            className="nav-link"
            onClick={() => handleNavClick('poetry')}
          >
            Poetry
          </button>
        </nav>

        {/* Header Right Actions */}
        <div className="header-actions">
          
          {/* Search bar */}
          <form className="header-search-form" onSubmit={onSearchSubmit}>
            <input
              type="text"
              placeholder="Search titles, authors..."
              value={searchQuery}
              onChange={onSearchChange}
              className="search-input"
              aria-label="Search bookstore"
            />
            <button type="submit" className="search-submit" aria-label="Search submit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </form>

          {/* User Sign In State */}
          <div className="user-action-container">
            {user ? (
              <div className="user-dropdown-wrapper">
                <button 
                  className="btn-user-greeting" 
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                >
                  Hi, {user.name}
                  <span className="dropdown-arrow">▼</span>
                </button>
                {userDropdownOpen && (
                  <div className="user-dropdown-menu">
                    <button className="dropdown-item" onClick={logout}>Sign out</button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                className="btn-signin" 
                onClick={() => setAuthModalOpen(true)}
              >
                Sign in
              </button>
            )}
          </div>

          {/* Shopping Bag Button */}
          <button 
            className={`btn-bag ${activePage === 'bag' ? 'active' : ''}`}
            onClick={() => navigate('bag')}
            aria-label={`Shopping bag containing ${bagItemsCount} items`}
          >
            <span className="bag-label">Bag</span>
            <span className="bag-count-badge animate-pulse">{bagItemsCount}</span>
          </button>
        </div>
      </div>

      {/* Navigation Drawer (Mobile) */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-search-wrapper">
          <form onSubmit={onSearchSubmit}>
            <input
              type="text"
              placeholder="Search titles, authors..."
              value={searchQuery}
              onChange={onSearchChange}
              className="mobile-search-input"
            />
          </form>
        </div>
        <nav className="mobile-nav-links">
          <button onClick={() => handleNavClick('home')}>Home</button>
          <button onClick={() => handleNavClick('all')}>Shop All</button>
          <button onClick={() => handleNavClick('fiction')}>Fiction</button>
          <button onClick={() => handleNavClick('mystery')}>Mystery</button>
          <button onClick={() => handleNavClick('children')}>Children</button>
          <button onClick={() => handleNavClick('poetry')}>Poetry</button>
          {user ? (
            <button onClick={() => { logout(); setMobileMenuOpen(false); }}>Sign out ({user.name})</button>
          ) : (
            <button onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }}>Sign in</button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
