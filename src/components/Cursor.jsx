import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const ringX = useRef(0);
  const ringY = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const isHovering = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    const onMouseMove = (e) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    };

    const onMouseEnterInteractive = () => {
      isHovering.current = true;
      dot.style.opacity = '0';
      dot.style.transform = 'translate(-50%, -50%) scale(0)';
      ring.style.width = '64px';
      ring.style.height = '64px';
      ring.style.background = 'rgba(220, 20, 60, 0.15)';
      ring.style.borderColor = 'transparent';
    };

    const onMouseLeaveInteractive = () => {
      isHovering.current = false;
      dot.style.opacity = '1';
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.background = 'transparent';
      ring.style.borderColor = 'rgba(220,20,60,0.6)';
    };

    // Add listeners to all interactive elements
    const addListeners = () => {
      const interactives = document.querySelectorAll(
        'a, button, .product-card, [role="button"], input, select, label, .size-btn, .nav-link'
      );
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };

    // Lerp ring to mouse
    const animate = () => {
      ringX.current += (mouseX.current - ringX.current) * 0.12;
      ringY.current += (mouseY.current - ringY.current) * 0.12;
      ring.style.left = ringX.current + 'px';
      ring.style.top = ringY.current + 'px';
      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove);
    rafRef.current = requestAnimationFrame(animate);

    // Use MutationObserver to handle dynamic elements
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    addListeners();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: '#DC143C',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 99998,
          transition: 'transform 0.2s ease, opacity 0.2s ease',
          mixBlendMode: 'normal',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(220,20,60,0.6)',
          background: 'transparent',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 99997,
          transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease, border-color 0.3s ease',
        }}
      />
    </>
  );
}
