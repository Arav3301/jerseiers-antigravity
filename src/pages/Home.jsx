import { Canvas } from '@react-three/fiber';
import { Suspense, useState, useEffect } from 'react';
import HeroCanvas from '../components/HeroCanvas';
import Lights from '../components/Lights';
import PostProcessing from '../components/PostProcessing';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home({ isLoaded }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / h;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" />
      
      {/* Sticky 3D Canvas Background */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', zIndex: 1, pointerEvents: 'none' }}>
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }} frameloop="always">
          <Suspense fallback={null}>
            <Lights />
            <HeroCanvas isLoaded={isLoaded} />
            <PostProcessing />
          </Suspense>
        </Canvas>
      </div>

      {/* 600vh Scroll Rig with HTML Overlay Texts */}
      <div id="scroll-container" style={{ position: 'relative', height: '600vh', zIndex: 2, pointerEvents: 'none' }}>
        
        {/* Scene 1 UI */}
        <div style={{ position: 'absolute', top: '10vh', left: '40px', color: '#DC143C', fontFamily: '"Space Mono"' }}>
          • EST. {(new Date()).getFullYear()}
        </div>
        <div style={{ 
          position: 'absolute', top: '70vh', width: '100%', textAlign: 'center',
          fontFamily: '"Bebas Neue"', fontSize: '18vw', color: '#111', lineHeight: 0.8,
          zIndex: -1 // Jersey drops in front of this
        }}>
          THE JERSEIERS
        </div>
        <div style={{ position: 'absolute', top: '80vh', right: '40px', writingMode: 'vertical-rl', color: '#333', fontSize: '10px' }}>
          SCROLL TO EXPLORE ↓
        </div>

        {/* Scene 2 UI (Crest) */}
        <div style={{ position: 'absolute', top: '130vh', left: '10vw' }}>
          <div style={{ color: '#DC143C', fontFamily: '"Space Mono"', marginBottom: '16px' }}>• CREST DETAIL</div>
          <div style={{ fontFamily: '"Bebas Neue"', fontSize: '80px', lineHeight: 1 }}>PURE<br/>HERITAGE</div>
          <div className="spec-row" style={{ marginTop: '24px', width: '240px' }}>
            <span>Embroidered Badge</span><span>Gold Thread Finish</span>
          </div>
          <div className="spec-row" style={{ width: '240px' }}>
            <span>Official Club License</span><span>Verified Authentic</span>
          </div>
        </div>

        {/* Scene 3 UI (Atmosphere) */}
        <div style={{ position: 'absolute', top: '270vh', width: '100%', textAlign: 'center', color: '#555', fontFamily: '"Space Mono"', letterSpacing: '0.3em' }}>
          3,000+ KITS DELIVERED ACROSS INDIA
        </div>

        {/* Scene 4 UI (Collection) */}
        <div style={{ position: 'absolute', top: '320vh', left: '10vw' }}>
          <div style={{ fontFamily: '"Bebas Neue"', fontSize: '72px', lineHeight: 1 }}>OUR<br/>BEST SELLERS</div>
        </div>

        {/* Scene 5 UI (Call to Action) */}
        <div style={{ position: 'absolute', top: '530vh', width: '100%', textAlign: 'center', pointerEvents: 'auto' }}>
          <div style={{ fontFamily: '"Bebas Neue"', fontSize: '10vw', color: '#333', lineHeight: 0.8 }}>WEAR THE</div>
          <div style={{ fontFamily: '"Bebas Neue"', fontSize: '16vw', color: '#DC143C', lineHeight: 0.8 }}>LEGEND</div>
          <button 
            className="btn-outline" 
            style={{ marginTop: '40px' }}
            onClick={() => {
              window.scrollTo({ top: window.innerHeight * 6, behavior: 'smooth' });
            }}
          >
            EXPLORE FULL COLLECTION →
          </button>
        </div>
      </div>

      {/* The Premium Shop Grid */}
      <section style={{ position: 'relative', zIndex: 10, background: '#050505', paddingTop: '100px', paddingBottom: '100px' }}>
        <div style={{ padding: '0 40px', maxWidth: '1600px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2px' }}>
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
