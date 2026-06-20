import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { books } from '../data/books';
import BookCard from '../components/BookCard';
import './Home.css';

const Home = () => {
  const { navigate, setActiveCategory, setSearchFilter, setSearchQuery } = useApp();

  // --- Slideshow State ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      label: 'STAFF FAVOURITES',
      title: 'The shelves we keep coming back to',
      desc: "Our booksellers pick the titles they can't stop pressing into customers' hands.",
      btnText: 'Browse bestsellers',
      bgColor: 'var(--cover-green)',
      action: () => {
        setActiveCategory('all');
        navigate('list');
      }
    },
    {
      label: 'HISTORICAL BIOGRAPHIES',
      title: 'Lives that shaped our world',
      desc: 'Explore the definitive, deep-dive narratives of history’s most influential figures.',
      btnText: 'Explore biography',
      bgColor: 'var(--cover-indigo)',
      action: () => {
        setActiveCategory('biography');
        navigate('list');
      }
    },
    {
      label: 'SCIENCE FICTION SPECIAL',
      title: 'New realms and digital worlds',
      desc: 'Embark on deep-space salvage missions and explore virtual realities of tomorrow.',
      btnText: 'Browse Sci-Fi',
      bgColor: 'var(--cover-teal)',
      action: () => {
        setActiveCategory('sci-fi');
        navigate('list');
      }
    }
  ];

  // Slide autoplay logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const handleGenreClick = (genreId) => {
    setActiveCategory(genreId);
    setSearchFilter('');
    setSearchQuery('');
    navigate('list');
  };

  // Get categories from books for rendering
  const genreCards = [
    { id: 'fiction', name: 'Fiction', count: '3 titles', color: 'var(--cover-brown)' },
    { id: 'mystery', name: 'Mystery', count: '2 titles', color: 'var(--cover-blue)' },
    { id: 'sci-fi', name: 'Sci-Fi', count: '2 titles', color: 'var(--cover-teal)' },
    { id: 'poetry', name: 'Poetry', count: '2 titles', color: 'var(--cover-maroon)' },
    { id: 'children', name: 'Children', count: '2 titles', color: 'var(--color-gold)' },
    { id: 'non-fiction', name: 'Non-fiction', count: '3 titles', color: 'var(--cover-purple)' },
  ];

  // Filter book lists
  const featuredBooks = books.slice(0, 5); // Curated list of first 5 books matching mockup
  const bestsellers = books.filter(b => b.badge === 'BESTSELLER').slice(0, 4);
  const newArrivals = books.filter(b => b.badge === 'NEW').slice(0, 4);

  return (
    <div className="home-page animate-fade">
      <div className="container">
        
        {/* Hero Slideshow Banner */}
        <section className="hero-slideshow-section" aria-label="Featured book collections">
          <div 
            className="hero-slide-container" 
            style={{ backgroundColor: slides[currentSlide].bgColor }}
          >
            {/* Arrows */}
            <button 
              className="slide-arrow prev" 
              onClick={handlePrevSlide}
              aria-label="Previous Slide"
            >
              ⟨
            </button>
            <button 
              className="slide-arrow next" 
              onClick={handleNextSlide}
              aria-label="Next Slide"
            >
              ⟩
            </button>

            {/* Slide content details */}
            <div className="slide-content animate-fade" key={currentSlide}>
              <span className="slide-label">{slides[currentSlide].label}</span>
              <h1 className="slide-title">{slides[currentSlide].title}</h1>
              <p className="slide-desc">{slides[currentSlide].desc}</p>
              <button 
                className="btn-secondary slide-action-btn"
                onClick={slides[currentSlide].action}
              >
                {slides[currentSlide].btnText}
              </button>
            </div>

            {/* Dot indicators */}
            <div className="slide-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </section>

        {/* Genre Pills Row */}
        <section className="genre-navigation-section" aria-labelledby="genre-section-title">
          <span className="section-label">FIND YOUR SHELF</span>
          <h2 id="genre-section-title" className="home-section-title">Browse by genre</h2>
          
          <div className="genre-grid-row">
            {genreCards.map(genre => (
              <div 
                key={genre.id} 
                className="genre-card" 
                style={{ backgroundColor: genre.color }}
                onClick={() => handleGenreClick(genre.id)}
              >
                <h3 className="genre-card-title">{genre.name}</h3>
                <span className="genre-card-count">{genre.count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured shelf */}
        <section className="home-shelf-section">
          <div className="section-title-container">
            <div>
              <span className="section-label">EDITOR'S PICKS</span>
              <h2 className="section-title">Featured this month</h2>
            </div>
            <button className="view-all-link" onClick={() => handleGenreClick('all')}>
              View all <span>→</span>
            </button>
          </div>
          <div className="grid-responsive-cards">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

        {/* Mid-Page Promo Banner */}
        <section className="promo-callout-section">
          <div className="promo-box">
            <div className="promo-text-content">
              <span className="promo-label">THE READING ROOM</span>
              <h2 className="promo-title">Free shipping on every order over $35</h2>
              <p className="promo-desc">
                Plus 15% off your first month and a weekly recommendation picked just for you.
              </p>
            </div>
            <button 
              className="btn-secondary promo-action-btn"
              onClick={() => {
                // Focus the email form in the footer
                const emailInput = document.querySelector('.newsletter-input');
                if (emailInput) {
                  emailInput.focus();
                  emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
            >
              Join free
            </button>
          </div>
        </section>

        {/* Bestsellers shelf */}
        <section className="home-shelf-section">
          <div className="section-title-container">
            <div>
              <span className="section-label">MOST LOVED</span>
              <h2 className="section-title">Bestsellers</h2>
            </div>
            <button className="view-all-link" onClick={() => handleGenreClick('all')}>
              View all <span>→</span>
            </button>
          </div>
          <div className="grid-responsive-cards">
            {bestsellers.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

        {/* New Arrivals shelf */}
        <section className="home-shelf-section">
          <div className="section-title-container">
            <div>
              <span className="section-label">HOT OFF THE PRESS</span>
              <h2 className="section-title">New arrivals</h2>
            </div>
            <button className="view-all-link" onClick={() => handleGenreClick('all')}>
              View all <span>→</span>
            </button>
          </div>
          <div className="grid-responsive-cards">
            {newArrivals.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
