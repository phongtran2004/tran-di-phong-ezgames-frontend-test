import './BookCover.css';

const BookCover = ({ title, author, coverColor, badge, size = 'standard' }) => {
  // Compute style with background color
  const coverStyle = {
    backgroundColor: coverColor || 'var(--cover-green)'
  };

  return (
    <div className={`book-cover-wrapper size-${size}`} style={coverStyle}>
      {/* 3D Spine effect overlay */}
      <div className="book-spine-effect"></div>
      
      {/* Inner shadow overlay for depth */}
      <div className="book-inner-shadow"></div>

      {/* Badges on cover */}
      {badge && (
        <span className={`cover-badge ${badge.toLowerCase()}`}>
          {badge}
        </span>
      )}

      {/* Book Cover Content */}
      <div className="cover-content">
        <h3 className="cover-title">{title}</h3>
        <p className="cover-author">{author}</p>
      </div>

      {/* Bottom edge shadow */}
      <div className="book-edge-effect"></div>
    </div>
  );
};

export default BookCover;
