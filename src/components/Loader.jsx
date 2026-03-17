import React, { useRef, useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const barRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    // Simulate loading progress
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            onComplete && onComplete();
          }, 900);
        }, 400);
      } else {
        setProgress(Math.floor(current));
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#050505',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: exiting ? 'none' : 'all',
      }}
    >
      {/* Top curtain */}
      <div
        className="loader-curtain-top"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#050505',
          transform: exiting ? 'translateY(-100%)' : 'translateY(0)',
          transition: 'transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)',
          zIndex: 2,
        }}
      />
      {/* Bottom curtain */}
      <div
        className="loader-curtain-bottom"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#050505',
          transform: exiting ? 'translateY(100%)' : 'translateY(0)',
          transition: 'transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)',
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          opacity: exiting ? 0 : 1,
          transition: 'opacity 0.4s ease',
          zIndex: 3,
        }}
      >
        {/* Brand */}
        <div
          style={{
            fontFamily: '"Bebas Neue", cursive',
            fontSize: '8vw',
            color: '#F0EDE8',
            letterSpacing: '0.08em',
            lineHeight: 1,
          }}
        >
          THE JERSEIERS
        </div>

        {/* Progress bar container */}
        <div
          style={{
            width: '280px',
            height: '1px',
            background: '#111',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            ref={barRef}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              background: '#DC143C',
              width: `${progress}%`,
              transition: 'width 0.1s linear',
            }}
          />
        </div>

        {/* Counter */}
        <div
          ref={countRef}
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: '11px',
            color: '#DC143C',
            letterSpacing: '0.2em',
          }}
        >
          {String(progress).padStart(3, '0')}%
        </div>

        <div
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: '10px',
            color: '#333',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          Loading Experience
        </div>
      </div>
    </div>
  );
}
