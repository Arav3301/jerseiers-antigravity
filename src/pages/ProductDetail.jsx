import { useState, useRef, useEffect, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import MasterJersey from '../components/MasterJersey';
import Lights from '../components/Lights';
import PostProcessing from '../components/PostProcessing';
import Customizer from '../components/Customizer';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  
  const [selectedSize, setSelectedSize] = useState('L');
  const [isAdding, setIsAdding] = useState(false);
  const [customCanvasRef, setCustomCanvasRef] = useState(null);
  
  const { addItem, toggleCart } = useCartStore();
  const controlsRef = useRef();

  // Stop auto-rotate on interaction, resume after 3s
  const [autoRotate, setAutoRotate] = useState(true);
  const timeoutRef = useRef();

  const handleInteraction = () => {
    setAutoRotate(false);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setAutoRotate(true);
    }, 3000);
  };

  if (!product) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ fontFamily: '"Bebas Neue"', fontSize: '48px' }}>PRODUCT NOT FOUND</h1>
      </div>
    );
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, selectedSize, null); // custom data could go here
    setTimeout(() => {
      setIsAdding(false);
      toggleCart();
    }, 800);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: '#050505', overflow: 'hidden' }}>
      
      {/* LEFT: 3D Canvas (55%) */}
      <div style={{ flex: '0 0 55%', position: 'relative' }} onPointerDown={handleInteraction} onWheel={handleInteraction}>
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <Suspense fallback={null}>
            <Lights />
            {/* The MasterJersey receives the dynamic texture canvas from the Customizer */}
            <group position={[0, -0.5, 0]}>
              <MasterJersey 
                textureURL={product.textureURL} 
                backTextureURL={product.backTextureURL}
                isCustomizing={!!customCanvasRef}
                customCanvasRef={customCanvasRef}
              />
            </group>
            <OrbitControls 
              ref={controlsRef}
              enablePan={false}
              minDistance={2}
              maxDistance={6}
              autoRotate={autoRotate}
              autoRotateSpeed={0.8}
              enableDamping
              dampingFactor={0.05}
            />
            <PostProcessing />
          </Suspense>
        </Canvas>
        
        {/* Helper text */}
        <div style={{
          position: 'absolute',
          bottom: '24px',
          width: '100%',
          textAlign: 'center',
          fontFamily: '"Space Mono"',
          fontSize: '10px',
          color: '#555',
          letterSpacing: '0.2em',
          pointerEvents: 'none'
        }}>
          DRAG TO ROTATE • INITIALIZE CUSTOMIZATION TO SEE BACK
        </div>
      </div>

      {/* RIGHT: Product Info (45%) */}
      <div style={{ 
        flex: '0 0 45%', 
        borderLeft: '1px solid #111', 
        padding: '0 80px', 
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <button 
          onClick={() => navigate(-1)}
          style={{
            background: 'none', border: 'none', color: '#888',
            fontFamily: '"Space Mono"', fontSize: '10px', cursor: 'none',
            display: 'flex', alignItems: 'center', gap: '8px',
            position: 'absolute', top: '40px'
          }}
        >
          <span>←</span> BACK
        </button>

        <div style={{ fontFamily: '"Space Mono"', color: '#DC143C', fontSize: '12px', letterSpacing: '0.3em', marginBottom: '16px' }}>
          {product.season.toUpperCase()}
        </div>
        
        <h1 style={{ fontFamily: '"Bebas Neue"', fontSize: '80px', lineHeight: 0.9, marginBottom: '24px' }}>
          {product.name}
        </h1>
        
        <div style={{ fontFamily: '"Barlow Condensed"', fontSize: '36px', color: '#DC143C', marginBottom: '32px' }}>
          ₹{product.price}
        </div>

        <p style={{ 
          fontFamily: '"Barlow Condensed"', fontWeight: 300, fontSize: '18px', 
          lineHeight: 1.6, color: '#aaa', marginBottom: '40px' 
        }}>
          {product.description}
        </p>

        {/* Size Selector */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: '"Space Mono"', fontSize: '10px', color: '#666', marginBottom: '12px' }}>SELECT SIZE</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {product.sizes.map(size => (
              <button
                key={size}
                className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Customizer */}
        <Customizer onChange={setCustomCanvasRef} />

        {/* ADD TO CART */}
        <button 
          className="btn-primary" 
          onClick={handleAddToCart}
          style={{ marginTop: '48px', position: 'relative', overflow: 'hidden' }}
        >
          {isAdding ? 'ADDING...' : 'ADD TO CART'}
        </button>

        <div style={{ textAlign: 'center', marginTop: '16px', fontFamily: '"Space Mono"', fontSize: '10px', color: '#555' }}>
          FREE STANDARD DELIVERY ACROSS INDIA
        </div>

      </div>
    </div>
  );
}
