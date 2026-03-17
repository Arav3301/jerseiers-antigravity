import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function Navbar() {
  const navRef = useRef(null);
  const location = useLocation();
  const { getTotalItems, toggleCart } = useCartStore();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 80) {
        navRef.current.style.background = 'rgba(5,5,5,0.92)';
        navRef.current.style.backdropFilter = 'blur(20px)';
        navRef.current.style.borderBottom = '1px solid #111';
      } else {
        navRef.current.style.background = 'transparent';
        navRef.current.style.backdropFilter = 'none';
        navRef.current.style.borderBottom = '1px solid transparent';
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        height: '64px',
        background: 'transparent',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid #DC143C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{
            fontFamily: '"Bebas Neue", cursive',
            fontSize: '16px',
            color: '#DC143C',
            letterSpacing: '0.05em',
          }}>TJ</span>
        </div>
        <span style={{
          fontFamily: '"Bebas Neue", cursive',
          fontSize: '18px',
          color: '#F0EDE8',
          letterSpacing: '0.2em',
        }}>THE JERSEIERS</span>
      </Link>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        {[
          { label: 'Collections', path: '/shop' },
          { label: 'Customize', path: '/customize' },
          { label: 'About', path: '/about' },
          { label: 'Contact', path: '/contact' },
        ].map(({ label, path }) => (
          <Link
            key={path}
            to={path}
            className={`nav-link ${isActive(path) ? 'active' : ''}`}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Right: Icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {/* Search icon */}
        <button
          style={{ background: 'none', border: 'none', color: '#F0EDE8', padding: '4px' }}
          aria-label="Search"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <line x1="15.5" y1="15.5" x2="22" y2="22" />
          </svg>
        </button>

        {/* Cart icon */}
        <button
          onClick={toggleCart}
          style={{
            background: 'none',
            border: 'none',
            color: '#F0EDE8',
            padding: '4px',
            position: 'relative',
          }}
          aria-label="Cart"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {totalItems > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: '#DC143C',
                color: '#fff',
                borderRadius: '50%',
                width: '16px',
                height: '16px',
                fontSize: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: '"Space Mono", monospace',
              }}
            >
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
