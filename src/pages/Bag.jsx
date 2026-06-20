import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { books } from '../data/books';
import BookCover from '../components/BookCover';
import './Bag.css';

const Bag = () => {
  const {
    bag,
    updateBagQuantity,
    removeFromBag,
    bagItemsCount,
    bagTotalAmount,
    clearBag,
    user,
    setAuthModalOpen,
    navigate
  } = useApp();

  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Find book details for each bag item
  const bagItems = bag.map(item => {
    const book = books.find(b => b.id === item.id);
    return {
      ...item,
      book
    };
  }).filter(item => item.book !== undefined);

  // Free shipping threshold calculations
  const shippingThreshold = 35.00;
  const flatShippingCost = 3.99;
  const isFreeShipping = bagTotalAmount >= shippingThreshold;
  const shippingCost = isFreeShipping ? 0 : flatShippingCost;
  const grandTotal = bagTotalAmount + shippingCost;
  
  const remainingForFreeShipping = shippingThreshold - bagTotalAmount;
  const freeShippingProgress = Math.min((bagTotalAmount / shippingThreshold) * 100, 100);

  const handleQuantityChange = (bookId, currentQty, amount) => {
    updateBagQuantity(bookId, currentQty + amount);
  };

  const handleCheckout = () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    // Generate simulated order receipt
    const randomOrder = 'PC-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomOrder);
    setCheckoutComplete(true);
  };

  const handleSuccessClose = () => {
    clearBag();
    setCheckoutComplete(false);
    navigate('home');
  };

  // --- Success Order Confirmation Page ---
  if (checkoutComplete) {
    return (
      <div className="bag-page success-page animate-fade">
        <div className="container success-container">
          <div className="success-icon-badge">✓</div>
          <h1 className="success-title">Thank you for your order, {user?.name}!</h1>
          <p className="success-order-id">Order Number: <strong>{orderNumber}</strong></p>
          <div className="success-details-card">
            <h3>Shipment Pending</h3>
            <p>We've sent a detailed receipt to <strong>{user?.email}</strong>. Your books will be hand-packed with care and shipped immediately from our shelves.</p>
          </div>
          <button className="btn-primary success-btn" onClick={handleSuccessClose}>
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bag-page animate-fade">
      <div className="container">
        
        {/* Breadcrumbs */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <button onClick={() => navigate('home')}>Home</button>
          <span className="separator">/</span>
          <span className="current-page">Bag</span>
        </nav>

        {/* Page Title */}
        <h1 className="bag-page-title">Your bag</h1>

        {bagItems.length === 0 ? (
          /* Empty Bag state */
          <div className="bag-empty-state animate-fade">
            <div className="empty-bag-icon">🛒</div>
            <h2 className="empty-bag-title">Your bag is empty</h2>
            <p className="empty-bag-desc">
              It looks like you haven't added any books yet. Explore our shelves to find your next favorite read!
            </p>
            <button className="btn-primary" onClick={() => navigate('list')}>
              Browse catalog
            </button>
          </div>
        ) : (
          /* Two-Column checkout layout */
          <div className="bag-layout-columns">
            
            {/* Left: Items list */}
            <section className="bag-items-column" aria-label="Bag items list">
              {bagItems.map(({ id, quantity, book }) => (
                <div key={id} className="cart-item-card animate-fade">
                  
                  {/* Micro Cover image */}
                  <div className="cart-item-cover-wrapper" onClick={() => navigate('detail', id)}>
                    <BookCover
                      title={book.title}
                      author={book.author}
                      coverColor={book.coverColor}
                      badge={null}
                      size="standard"
                    />
                  </div>

                  {/* Book details block */}
                  <div className="cart-item-details">
                    <h3 className="cart-item-title" onClick={() => navigate('detail', id)}>
                      {book.title}
                    </h3>
                    <p className="cart-item-author">{book.author}</p>
                    <button className="cart-item-remove-btn" onClick={() => removeFromBag(id)}>
                      Remove
                    </button>
                  </div>

                  {/* Quantity Modifier */}
                  <div className="cart-item-quantity-control">
                    <button 
                      className="qty-btn minus" 
                      onClick={() => handleQuantityChange(id, quantity, -1)}
                      aria-label="Decrease quantity"
                    >
                      —
                    </button>
                    <span className="qty-val">{quantity}</span>
                    <button 
                      className="qty-btn plus" 
                      onClick={() => handleQuantityChange(id, quantity, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal price block */}
                  <div className="cart-item-price-column">
                    <span className="cart-item-price">
                      ${(book.price * quantity).toFixed(2)}
                    </span>
                  </div>

                </div>
              ))}
            </section>

            {/* Right: Checkout summary summary card */}
            <section className="bag-summary-column" aria-labelledby="order-summary-title">
              <div className="order-summary-card">
                <h2 id="order-summary-title" className="summary-title">Order summary</h2>
                
                {/* Cost breakdowns */}
                <div className="summary-row">
                  <span>Subtotal ({bagItemsCount} {bagItemsCount === 1 ? 'item' : 'items'})</span>
                  <span>${bagTotalAmount.toFixed(2)}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{isFreeShipping ? 'Free' : `$${flatShippingCost.toFixed(2)}`}</span>
                </div>

                {/* Shipping threshold meters */}
                <div className="shipping-upsell-container">
                  <div className="shipping-progress-bar-bg">
                    <div 
                      className="shipping-progress-bar-fill" 
                      style={{ width: `${freeShippingProgress}%` }}
                    ></div>
                  </div>
                  <p className="shipping-upsell-text">
                    {isFreeShipping ? (
                      <span className="free-shipping-success">✓ You qualify for free shipping!</span>
                    ) : (
                      <span>
                        Add <strong>${remainingForFreeShipping.toFixed(2)}</strong> more for <strong>FREE</strong> shipping.
                      </span>
                    )}
                  </p>
                </div>

                {/* Divider line */}
                <div className="summary-divider"></div>

                {/* Total cost */}
                <div className="summary-row grand-total-row">
                  <span>Total</span>
                  <span className="grand-total-val">${grandTotal.toFixed(2)}</span>
                </div>

                {/* Checkout Trigger */}
                <button className="btn-primary checkout-action-btn" onClick={handleCheckout}>
                  Checkout
                </button>

                <p className="checkout-hint">
                  {user ? 'Fast checkout enabled.' : "You'll be asked to sign in to complete your order."}
                </p>
              </div>
            </section>

          </div>
        )}

      </div>
    </div>
  );
};

export default Bag;
