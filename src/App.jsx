import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import Ticker from './components/Ticker';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import { useCartStore } from './store/cartStore';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Temporary Cart Sidebar implementation
function CartSidebar() {
  const { isCartOpen, items, toggleCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();

  return (
    <div 
      style={{
        position: 'fixed', top: 0, right: 0, width: '400px', height: '100vh',
        background: '#0D0D0D', borderLeft: '1px solid #222', zIndex: 99999,
        transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        display: 'flex', flexDirection: 'column'
      }}
    >
      <div style={{ padding: '32px', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between' }}>
        <h2 style={{ fontFamily: '"Bebas Neue"', fontSize: '32px', letterSpacing: '0.05em' }}>CART ({items.length})</h2>
        <button onClick={toggleCart} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'none' }}>×</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
        {items.length === 0 ? (
          <div style={{ color: '#666', fontFamily: '"Space Mono"', fontSize: '12px' }}>Your cart is empty.</div>
        ) : (
          items.map(item => (
            <div key={`${item.id}-${item.size}`} style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '80px', height: '100px', background: '#222', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: '"Bebas Neue"', fontSize: '20px' }}>{item.name}</div>
                <div style={{ fontFamily: '"Space Mono"', fontSize: '10px', color: '#DC143C' }}>SIZE: {item.size}</div>
                <div style={{ fontFamily: '"Barlow Condensed"', fontSize: '18px', marginTop: '8px' }}>₹{item.price}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px' }}>
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} style={{ background: 'none', border: '1px solid #333', color: '#fff', width: '24px' }}>-</button>
                  <span style={{ fontFamily: '"Space Mono"', fontSize: '12px' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} style={{ background: 'none', border: '1px solid #333', color: '#fff', width: '24px' }}>+</button>
                  <button onClick={() => removeItem(item.id, item.size)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#DC143C', fontSize: '10px', fontFamily: '"Space Mono"' }}>REMOVE</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ padding: '32px', borderTop: '1px solid #222', background: '#050505' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontFamily: '"Barlow Condensed"', fontSize: '24px' }}>
          <span>TOTAL</span>
          <span style={{ color: '#DC143C' }}>₹{getTotalPrice()}</span>
        </div>
        <button className="btn-primary" onClick={() => alert('Checkout flow not implemented yet!')}>
          CHECKOUT
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <Cursor />
      
      {!isLoaded && <Loader onComplete={() => setIsLoaded(true)} />}

      <div style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        <Navbar />
        <CartSidebar />
        
        <Routes>
          <Route path="/" element={<Home isLoaded={isLoaded} />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
        
        <Ticker />
      </div>
    </Router>
  );
}
