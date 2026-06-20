import BookCover from './BookCover';
import { useApp } from '../context/AppContext';
import './BookCard.css';

const BookCard = ({ book }) => {
  const { navigate } = useApp();

  const handleCardClick = () => {
    navigate('detail', book.id);
  };

  return (
    <div className="book-card" onClick={handleCardClick}>
      <div className="book-card-cover-container">
        <BookCover
          title={book.title}
          author={book.author}
          coverColor={book.coverColor}
          badge={book.badge}
          size="standard"
        />
      </div>
      
      <div className="book-card-details">
        <h4 className="book-card-title">{book.title}</h4>
        <p className="book-card-author">{book.author}</p>
        
        <div className="book-card-footer">
          <div className="book-card-price-container">
            <span className="book-card-price">${book.price.toFixed(2)}</span>
            {book.originalPrice && (
              <span className="book-card-original-price">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <div className="book-card-rating">
            <span className="star-icon">★</span>
            <span className="rating-val">{book.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
