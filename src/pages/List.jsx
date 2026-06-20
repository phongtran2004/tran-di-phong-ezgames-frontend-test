import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { books, genres } from '../data/books';
import BookCard from '../components/BookCard';
import './List.css';

const List = () => {
  const {
    activeCategory,
    setActiveCategory,
    sortOption,
    setSortOption,
    searchFilter,
    clearSearch,
    navigate
  } = useApp();

  // Handle category changes
  const handleCategorySelect = (categoryId) => {
    setActiveCategory(categoryId);
    clearSearch();
  };

  // Filter & Sort books
  const processedBooks = useMemo(() => {
    let list = [...books];

    // 1. Search Query Filter
    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      list = list.filter(
        book =>
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter (if not 'all')
    if (activeCategory !== 'all') {
      list = list.filter(
        book => book.genre.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    // 3. Sorting
    if (sortOption === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating-desc') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [searchFilter, activeCategory, sortOption]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    clearSearch();
    setSortOption('featured');
  };

  // Build breadcrumbs path
  const currentCategoryName = genres.find(g => g.id === activeCategory)?.name || 'Books';

  return (
    <div className="list-page animate-fade">
      <div className="container">
        
        {/* Breadcrumbs */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <button onClick={() => navigate('home')}>Home</button>
          <span className="separator">/</span>
          <span className="current-page">Books</span>
        </nav>

        {/* Title and Metadata info */}
        <section className="list-header-section" aria-labelledby="list-page-title">
          <h1 id="list-page-title" className="list-title">
            {searchFilter 
              ? `Search results for "${searchFilter}"` 
              : activeCategory === 'all' 
                ? 'All books' 
                : `${currentCategoryName} books`
            }
          </h1>
          <p className="list-count">
            {processedBooks.length} {processedBooks.length === 1 ? 'title' : 'titles'} in the collection
          </p>
        </section>

        {/* Actions bar: Category pills + Sorting select */}
        <div className="list-actions-bar">
          <div className="category-pills-container">
            {genres.map(genre => (
              <button
                key={genre.id}
                className={`pill-btn ${activeCategory === genre.id ? 'active' : ''}`}
                onClick={() => handleCategorySelect(genre.id)}
              >
                {genre.name}
              </button>
            ))}
          </div>

          <div className="sorting-selector-container">
            <label htmlFor="sort-select" className="sort-label">Sort by</label>
            <select
              id="sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="sort-dropdown"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid display / Empty state */}
        <section className="list-books-section">
          {processedBooks.length > 0 ? (
            <div className="grid-responsive-cards animate-fade">
              {processedBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="list-empty-state animate-fade">
              <div className="empty-state-icon">🕳</div>
              <h2 className="empty-state-title">No books match your criteria</h2>
              <p className="empty-state-desc">
                Try searching for something else or clearing your filters to see our full catalogue.
              </p>
              <button className="btn-primary" onClick={handleResetFilters}>
                Clear all filters
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default List;
