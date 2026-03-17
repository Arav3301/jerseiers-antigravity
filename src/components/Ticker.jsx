export default function Ticker() {
  const items = [
    '• FREE DELIVERY ACROSS INDIA',
    '• RETRO KITS',
    '• CONCEPT JERSEYS',
    '• REAL MADRID',
    '• BARCELONA',
    '• AUTHENTIC QUALITY',
    '• THE JERSEIERS',
    '• WEAR THE LEGEND',
    '• AC MILAN',
    '• ARGENTINA',
    '• BRAZIL 1970',
    '• JUVENTUS',
  ];

  const text = items.join('    ');

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '28px',
        background: '#050505',
        borderTop: '1px solid #111',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        zIndex: 9000,
      }}
    >
      <div className="ticker-inner"
        style={{
          fontFamily: '"Space Mono", monospace',
          fontSize: '10px',
          color: '#444',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          animation: 'ticker 30s linear infinite',
          whiteSpace: 'nowrap',
        }}
      >
        {/* Duplicate for seamless loop */}
        <span style={{ paddingRight: '80px' }}>{text}</span>
        <span style={{ paddingRight: '80px' }}>{text}</span>
      </div>
    </div>
  );
}
