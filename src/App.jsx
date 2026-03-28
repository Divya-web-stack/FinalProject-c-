import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import CartItem from './CartItem';
import './App.css';

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [showCart, setShowCart] = useState(false);
  
  // Calculate total items in the cart for the badge
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleGetStarted = () => {
    setShowProducts(true);
    setShowCart(false);
    // Scroll to top when showing products
    window.scrollTo(0, 0);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
    setShowProducts(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
    setShowProducts(true);
  };

  return (
    <div className="app-container">
      {/* GLOBAL NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => { setShowProducts(false); setShowCart(false); }} style={{ cursor: 'pointer' }}>
          <span className="brand-icon">🌿</span> Paradise Nursery
        </div>
        <div className="nav-links">
          <button className="nav-button" onClick={() => { setShowProducts(false); setShowCart(false); }}>Home</button>
          <button className="nav-button" onClick={handleGetStarted}>Shop Plants</button>
          <div className="cart-icon" onClick={handleCartClick}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </div>
        </div>
      </nav>

      {/* DYNAMIC RENDERING OF PAGES */}
      {showCart ? (
        <CartItem onContinueShopping={handleContinueShopping} />
      ) : showProducts ? (
        <ProductList />
      ) : (
        <div className="landing-page-flow">
          {/* HERO SECTION */}
          <header className="hero-section">
            <div className="hero-content">
              <h1>Welcome to Paradise Nursery</h1>
              <p className="subtitle">Where Green Meets Serenity. Transform your living space into a breathtaking oasis.</p>
              <button className="get-started-button" onClick={handleGetStarted}>
                Get Started
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '10px' }}><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </button>
            </div>
          </header>

          {/* ABOUT US SECTION */}
          <section className="about-section">
            <AboutUs />
          </section>

          {/* FOOTER */}
          <footer className="footer-section">
            <div className="footer-content">
              <div className="footer-brand">
                <h3>🌿 Paradise Nursery</h3>
                <p>Bringing nature's serenity directly to your doorstep.</p>
              </div>
              <div className="footer-links">
                <a href="#about">About Us</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Paradise Nursery. All rights reserved.</p>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
