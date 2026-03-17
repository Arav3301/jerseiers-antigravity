import { useEffect, useRef, useState } from 'react';

// This component acts purely as a UI to drive a background Canvas API 
// that eventually writes to a Texture that MasterJersey consumes.
export default function Customizer({ onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  
  // We use an offscreen canvas to paint the text
  const canvasRef = useRef(null);

  useEffect(() => {
    // Create the offscreen canvas once
    if (!canvasRef.current) {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 1024;
      canvasRef.current = c;
    }
  }, []);

  useEffect(() => {
    // Every time name/number changes, repaint the canvas
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    
    // Clear
    ctx.fillStyle = '#111'; // Match jersey base color
    ctx.fillRect(0, 0, 1024, 1024);

    // Draw Name
    ctx.fillStyle = '#F0EDE8';
    ctx.textAlign = 'center';
    ctx.font = '120px "Bebas Neue"';
    ctx.fillText(name.toUpperCase(), 512, 300);

    // Draw Number
    ctx.font = '400px "Bebas Neue"';
    ctx.fillText(number.substring(0,2), 512, 700);

    // Pass the canvas ref up to the parent so the 3D texture can read it
    if (onChange) {
      onChange(canvasRef);
    }
  }, [name, number, onChange]);

  return (
    <div style={{ marginTop: '32px', borderTop: '1px solid #222', paddingTop: '24px' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          color: '#DC143C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: '"Barlow Condensed"',
          fontSize: '16px',
          letterSpacing: '0.1em',
          cursor: 'none'
        }}
      >
        <span>PERSONALIZE YOUR KIT</span>
        <span>{isOpen ? '−' : '+'}</span>
      </button>

      <div className={`customizer-content ${isOpen ? 'open' : ''}`}>
        <div style={{ marginTop: '24px', display: 'flex', gap: '16px' }}>
          <div style={{ flex: 2 }}>
            <label style={{ display: 'block', fontSize: '10px', fontFamily: '"Space Mono"', color: '#666', marginBottom: '8px' }}>NAME</label>
            <input 
              type="text" 
              maxLength="10"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="YOUR NAME"
              style={{
                width: '100%',
                background: '#111',
                border: '1px solid #333',
                color: '#fff',
                padding: '12px',
                fontFamily: '"Bebas Neue"',
                fontSize: '20px',
                letterSpacing: '0.1em',
                outline: 'none',
                cursor: 'none'
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '10px', fontFamily: '"Space Mono"', color: '#666', marginBottom: '8px' }}>NUMBER</label>
            <input 
              type="text" 
              maxLength="2"
              value={number}
              onChange={(e) => setNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="10"
              style={{
                width: '100%',
                background: '#111',
                border: '1px solid #333',
                color: '#fff',
                padding: '12px',
                fontFamily: '"Bebas Neue"',
                fontSize: '20px',
                textAlign: 'center',
                outline: 'none',
                cursor: 'none'
              }}
            />
          </div>
        </div>
        <p style={{ marginTop: '12px', fontSize: '11px', fontFamily: '"Space Mono"', color: '#888' }}>
          Live preview updates the 3D model texture instantly.
        </p>
      </div>
    </div>
  );
}
