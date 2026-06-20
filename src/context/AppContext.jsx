/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from 'react';
import { books } from '../data/books';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- Hash-based Router State ---
  const [activePage, setActivePage] = useState('home'); // 'home' | 'list' | 'detail' | 'bag'
  const [activeBookId, setActiveBookId] = useState(null);

  // Synchronize hash with react state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      if (hash === '#/') {
        setActivePage('home');
        setActiveBookId(null);
      } else if (hash === '#/books') {
        setActivePage('list');
        setActiveBookId(null);
      } else if (hash.startsWith('#/books/')) {
        const bookId = hash.replace('#/books/', '');
        const bookExists = books.some(b => b.id === bookId);
        if (bookExists) {
          setActivePage('detail');
          setActiveBookId(bookId);
        } else {
          setActivePage('home');
          setActiveBookId(null);
          window.location.hash = '#/';
        }
      } else if (hash === '#/bag') {
        setActivePage('bag');
        setActiveBookId(null);
      } else {
        setActivePage('home');
        setActiveBookId(null);
        window.location.hash = '#/';
      }
      // Scroll to top on route change
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Run once on mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page, bookId = null) => {
    if (page === 'home') {
      window.location.hash = '#/';
    } else if (page === 'list') {
      window.location.hash = '#/books';
    } else if (page === 'detail' && bookId) {
      window.location.hash = `#/books/${bookId}`;
    } else if (page === 'bag') {
      window.location.hash = '#/bag';
    }
  };

  // --- Shopping Bag State ---
  const [bag, setBag] = useState(() => {
    try {
      const savedBag = localStorage.getItem('pages_co_bag');
      return savedBag ? JSON.parse(savedBag) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pages_co_bag', JSON.stringify(bag));
  }, [bag]);

  const addToBag = (bookId, quantity = 1) => {
    setBag(prevBag => {
      const existingItem = prevBag.find(item => item.id === bookId);
      if (existingItem) {
        return prevBag.map(item =>
          item.id === bookId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevBag, { id: bookId, quantity }];
    });
    
    // Custom Toast animation indicator can listen to this or we can show state
  };

  const removeFromBag = (bookId) => {
    setBag(prevBag => prevBag.filter(item => item.id !== bookId));
  };

  const updateBagQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromBag(bookId);
      return;
    }
    setBag(prevBag =>
      prevBag.map(item =>
        item.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearBag = () => {
    setBag([]);
  };

  // --- Wishlist State ---
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem('pages_co_wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pages_co_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (bookId) => {
    setWishlist(prev =>
      prev.includes(bookId)
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  };

  const isWishlisted = (bookId) => wishlist.includes(bookId);

  // --- Search & Filters State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortOption, setSortOption] = useState('featured');

  // Trigger search logic
  const handleSearchSubmit = (query) => {
    setSearchFilter(query);
    setSearchQuery(query);
    setActiveCategory('all'); // Reset category when searching
    navigate('list');
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchFilter('');
  };

  // --- User Authentication State ---
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('pages_co_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);

  const login = (email) => {
    // Simulate user fetch/login
    // Extracts username from email prefix for a friendly touch
    const name = email.split('@')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser = {
      email,
      name: formattedName
    };
    setUser(mockUser);
    localStorage.setItem('pages_co_user', JSON.stringify(mockUser));
    setAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pages_co_user');
  };

  // --- Derived State Calculations ---
  const bagItemsCount = bag.reduce((acc, item) => acc + item.quantity, 0);

  const bagTotalAmount = bag.reduce((acc, item) => {
    const book = books.find(b => b.id === item.id);
    return acc + (book ? book.price * item.quantity : 0);
  }, 0);

  return (
    <AppContext.Provider
      value={{
        activePage,
        activeBookId,
        navigate,
        bag,
        addToBag,
        removeFromBag,
        updateBagQuantity,
        clearBag,
        wishlist,
        toggleWishlist,
        isWishlisted,
        searchQuery,
        setSearchQuery,
        searchFilter,
        setSearchFilter,
        handleSearchSubmit,
        clearSearch,
        activeCategory,
        setActiveCategory,
        sortOption,
        setSortOption,
        user,
        login,
        logout,
        authModalOpen,
        setAuthModalOpen,
        bagItemsCount,
        bagTotalAmount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
