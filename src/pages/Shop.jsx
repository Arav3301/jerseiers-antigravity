import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products, leagues } from '../data/products';

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'ALL') return products;
    return products.filter(p => p.league === activeFilter);
  }, [activeFilter]);

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh', background: '#050505' }}>
      <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 40px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '60px' }}>
          <h1 style={{ fontFamily: '"Bebas Neue"', fontSize: '80px', lineHeight: 0.9 }}>
            THE ARCHIVE <span style={{ color: '#DC143C' }}>.</span>
          </h1>
          <p style={{ fontFamily: '"Space Mono"', color: '#666', fontSize: '12px', marginTop: '16px' }}>
            EXPLORE THE COMPLETE COLLECTION OF FOOTBALL HERITAGE
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {leagues.map(league => (
            <button
              key={league}
              onClick={() => setActiveFilter(league)}
              style={{
                background: 'transparent',
                border: `1px solid ${activeFilter === league ? '#DC143C' : '#333'}`,
                color: activeFilter === league ? '#DC143C' : '#888',
                padding: '8px 24px',
                fontFamily: '"Barlow Condensed"',
                fontSize: '14px',
                letterSpacing: '0.1em',
                cursor: 'none',
                transition: 'all 0.3s'
              }}
            >
              {league}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '2px' 
        }}>
          {filteredProducts.map(product => (
            <div key={product.id} style={{ animation: 'fadeIn 0.5s ease' }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
