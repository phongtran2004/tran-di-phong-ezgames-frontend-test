import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { books } from '../data/books';
import BookCover from '../components/BookCover';
import BookCard from '../components/BookCard';
import './Detail.css';

const Detail = () => {
  const {
    activeBookId,
    addToBag,
    toggleWishlist,
    isWishlisted,
    navigate
  } = useApp();

  const [addedFeedback, setAddedFeedback] = useState(false);

  // Retrieve current active book
  const book = books.find(b => b.id === activeBookId);

  if (!book) {
    return (
      <div className="container error-container animate-fade">
        <h2>Book not found</h2>
        <button className="btn-primary" onClick={() => navigate('home')}>
          Back to home
        </button>
      </div>
    );
  }

  const handleAddToBag = () => {
    addToBag(book.id, 1);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 2000);
  };

  // Find related books (same genre, excluding current book)
  const relatedBooks = books
    .filter(b => b.genre === book.genre && b.id !== book.id)
    .slice(0, 4);

  // Fallback if no same-genre books
  const recommendations = relatedBooks.length >= 2 
    ? relatedBooks 
    : books.filter(b => b.id !== book.id).slice(0, 4);

  const wishlisted = isWishlisted(book.id);

  return (
    <div className="detail-page animate-fade">
      <div className="container">
        
        {/* Breadcrumbs */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <button onClick={() => navigate('home')}>Home</button>
          <span className="separator">/</span>
          <button onClick={() => navigate('list')}>Books</button>
          <span className="separator">/</span>
          <span className="current-page">{book.title}</span>
        </nav>

        {/* Product Layout Section */}
        <section className="product-layout" aria-labelledby="book-detail-title">
          
          {/* Left: Large Cover */}
          <div className="product-cover-column animate-fade">
            <BookCover
              title={book.title}
              author={book.author}
              coverColor={book.coverColor}
              badge={book.badge}
              size="large"
            />
          </div>

          {/* Right: Info Contents */}
          <div className="product-info-column">
            
            {/* Genre Badge */}
            <span className="product-genre-label">{book.genre}</span>

            {/* Title & Author */}
            <h1 id="book-detail-title" className="product-title">{book.title}</h1>
            <p className="product-author">by {book.author}</p>

            {/* Review / Meta Row */}
            <div className="product-meta-row">
              <div className="rating-stars">
                <span>★</span>
                <span className="rating-text">{book.rating.toFixed(1)}</span>
              </div>
              <span className="meta-divider">·</span>
              <span>{book.specs.pages} pages</span>
              <span className="meta-divider">·</span>
              <span>{book.specs.published}</span>
            </div>

            {/* Pricing Section */}
            <div className="product-price-row">
              <span className="product-price">${book.price.toFixed(2)}</span>
              {book.originalPrice && (
                <span className="product-original-price">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="product-description">{book.description}</p>

            {/* Actions Bar */}
            <div className="product-actions-bar">
              <button 
                className={`btn-primary add-bag-btn ${addedFeedback ? 'added' : ''}`}
                onClick={handleAddToBag}
              >
                {addedFeedback ? '✓ Added to bag' : `Add to bag — $${book.price.toFixed(2)}`}
              </button>

              <button 
                className={`btn-outline wishlist-btn ${wishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(book.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <span className="heart-icon">{wishlisted ? '♥' : '♡'}</span>
                <span>{wishlisted ? 'Wishlisted' : 'Wishlist'}</span>
              </button>
            </div>

            {/* Specifications sheet */}
            <div className="product-specs-sheet">
              <div className="spec-item">
                <span className="spec-key">FORMAT</span>
                <span className="spec-val">{book.specs.format}</span>
              </div>
              <div className="spec-item">
                <span className="spec-key">PAGES</span>
                <span className="spec-val">{book.specs.pages}</span>
              </div>
              <div className="spec-item">
                <span className="spec-key">PUBLISHED</span>
                <span className="spec-val">{book.specs.published}</span>
              </div>
              <div className="spec-item">
                <span className="spec-key">PUBLISHER</span>
                <span className="spec-val">{book.specs.publisher}</span>
              </div>
              <div className="spec-item">
                <span className="spec-key">LANGUAGE</span>
                <span className="spec-val">{book.specs.language}</span>
              </div>
              <div className="spec-item">
                <span className="spec-key">ISBN</span>
                <span className="spec-val">{book.specs.isbn}</span>
              </div>
            </div>

          </div>

        </section>

        {/* You may also like Section */}
        <section className="recommendations-section">
          <div className="section-title-container">
            <h2 className="section-title">You may also like</h2>
          </div>
          
          <div className="grid-responsive-cards">
            {recommendations.map(bookItem => (
              <BookCard key={bookItem.id} book={bookItem} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Detail;
