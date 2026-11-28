export default function Ticker() {
  const items = [
    '21+ YEARS ON TEXAS ROOFS',
    'OWENS CORNING PREFERRED CONTRACTOR',
    'A+ BBB ACCREDITED BUSINESS',
    'GOOGLE GUARANTEED CONTRACTOR',
    'CLASS 4 IMPACT RESISTANT SYSTEMS',
    'COMMERCIAL TPO & STANDING SEAM',
    'EMERGENCY LEAK DISPATCH: 855-ROOF-777',
    'DALLAS-FORT WORTH METROPLEX'
  ];

  return (
    <div
      style={{
        backgroundColor: '#16130F',
        borderTop: '2px solid #16130F',
        borderBottom: '2px solid #16130F',
        padding: '12px 0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        color: '#EEEAE1',
        display: 'flex'
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          gap: '3rem',
          animation: 'tickerSlide 24s linear infinite',
          fontFamily: '"Big Shoulders Display", sans-serif',
          fontSize: '18px',
          fontWeight: 800,
          letterSpacing: '0.08em',
          textTransform: 'uppercase'
        }}
      >
        {items.concat(items).map((item, idx) => (
          <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
            <span>{item}</span>
            <span style={{ color: '#FF4A1C' }}>•</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes tickerSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
