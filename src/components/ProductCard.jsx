import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const cardRef = useRef(null);
  const navigate = useNavigate();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize coordinates to -1 to 1
    const xNorm = (x / rect.width) * 2 - 1;
    const yNorm = (y / rect.height) * 2 - 1;

    // Apply tilt
    cardRef.current.style.transform = `rotateX(${-yNorm * 8}deg) rotateY(${xNorm * 8}deg)`;
    
    // Apply dynamic lighting highlight based on cursor position
    cardRef.current.style.boxShadow = `
      0 0 40px rgba(220,20,60,0.2),
      ${-xNorm * 10}px ${-yNorm * 10}px 30px rgba(255,255,255,0.05) inset
    `;
    cardRef.current.style.borderColor = 'rgba(220,20,60,0.4)';
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateX(0deg) rotateY(0deg)`;
    cardRef.current.style.boxShadow = 'none';
    cardRef.current.style.borderColor = 'transparent';
  };

  return (
    <div
      ref={cardRef}
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        aspectRatio: '3/4',
        background: '#0D0D0D',
        border: '1px solid transparent',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '24px',
      }}
    >
      {/* 2D Flat-lay Photo Placeholder */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: `url(${product.textureURL}) center/cover no-repeat`,
          opacity: 0.3, // Dimmed intentionally for editorial feel
          filter: 'grayscale(100%)',
          transition: 'opacity 0.4s, filter 0.4s',
          zIndex: 0
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.7';
          e.currentTarget.style.filter = 'grayscale(0%)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '0.3';
          e.currentTarget.style.filter = 'grayscale(100%)';
        }}
      />
      
      {/* Product Info Overlay */}
      <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
        <div style={{ fontFamily: '"Space Mono", monospace', fontSize: '10px', color: '#DC143C', marginBottom: '8px' }}>
          {product.season.toUpperCase()}
        </div>
        <div style={{ fontFamily: '"Bebas Neue", cursive', fontSize: '28px', color: '#F0EDE8', lineHeight: 1 }}>
          {product.name}
        </div>
        <div style={{ 
          fontFamily: '"Barlow Condensed", sans-serif', 
          fontSize: '24px', 
          color: '#DC143C', 
          marginTop: '4px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline'
        }}>
          ₹{product.price}
          <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#aaa' }}>VIEW KIT →</span>
        </div>
      </div>
    </div>
  );
}
