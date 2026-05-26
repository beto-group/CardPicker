const scaleFactor = 1.4;
const cardWidth = `${150 * scaleFactor}px`;
const cardHeight = `${220 * scaleFactor}px`;
const cardBorderRadius = `${12 * scaleFactor}px`;
const cardPadding = `${10 * scaleFactor}px`;
const cardBoxShadow = `0 ${8 * scaleFactor}px ${24 * scaleFactor}px rgba(155, 135, 245, 0.15), 0 0 ${40 * scaleFactor}px rgba(155, 135, 245, 0.05)`;

function LoadingSpinner() {
  const spinnerStyle = `
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  `;
  return (
    <><style>{spinnerStyle}</style>
    <div style={{ 
      border: '3px solid rgba(155, 135, 245, 0.1)', 
      borderTop: '3px solid rgba(155, 135, 245, 0.4)', 
      borderRadius: '50%', 
      width: '20px', 
      height: '20px', 
      animation: 'spin 1s linear infinite' 
    }}></div></>
  );
}

function PlayingCard({ card, dc }) {
  if (!card) return null;
  const activeDc = dc || window.dc;
  const { suit, rank } = card;
  
  // Enigmatic dark card base
  const baseCardStyle = { 
    backgroundColor: '#0a0a0a', 
    border: '1px solid rgba(155, 135, 245, 0.3)', 
    borderRadius: cardBorderRadius, 
    width: cardWidth, 
    height: cardHeight, 
    position: 'relative', 
    fontWeight: '300', 
    boxShadow: cardBoxShadow, 
    userSelect: 'none', 
    boxSizing: 'border-box',
    background: 'radial-gradient(ellipse at center, #1a1a1a 0%, #0a0a0a 100%)',
    transition: 'all 0.3s ease',
    overflow: 'hidden'
  };
  
  if (suit === 'JOKER') {
    return (
      <div style={{ 
        ...baseCardStyle,
        border: '1px solid rgba(155, 135, 245, 0.5)',
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        position: 'relative'
      }}>
        {/* Mystical background pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.05,
          background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(155, 135, 245, 0.1) 10px, rgba(155, 135, 245, 0.1) 20px)'
        }} />
        
        {activeDc && <activeDc.Icon icon="sparkles" style={{ fontSize: `${3 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.6)', marginBottom: '15px' }} />}
        <div style={{ fontSize: `${1.5 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.8)', fontWeight: '600', letterSpacing: '8px', textShadow: '0 0 20px rgba(155, 135, 245, 0.4)' }}>JOKER</div>
        {activeDc && <activeDc.Icon icon="zap" style={{ fontSize: `${2 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.6)', marginTop: '15px' }} />}
      </div>
    );
  }
  
  // Subtle purple for all suits
  const suitColor = 'rgba(155, 135, 245, 0.7)';
  const glowColor = 'rgba(155, 135, 245, 0.3)';
  
  // Mystical suit icons mapping
  const suitIcons = {
    '♥': 'heart',
    '♦': 'diamond',
    '♣': 'club',
    '♠': 'spade'
  };
  
  return (
    <div style={{ 
      ...baseCardStyle,
      padding: cardPadding
    }}>
      {/* Subtle mystical background pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0.03,
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(155, 135, 245, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(155, 135, 245, 0.1) 0%, transparent 50%)',
        pointerEvents: 'none'
      }} />
      
      {/* Mystical corner runes */}
      <div style={{ 
        position: 'absolute', 
        top: `${6 * scaleFactor}px`, 
        left: `${6 * scaleFactor}px`,
        fontSize: `${0.6 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.2)'
      }}>◈</div>
      <div style={{ 
        position: 'absolute', 
        top: `${6 * scaleFactor}px`, 
        right: `${6 * scaleFactor}px`,
        fontSize: `${0.6 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.2)'
      }}>◈</div>
      <div style={{ 
        position: 'absolute', 
        bottom: `${6 * scaleFactor}px`, 
        left: `${6 * scaleFactor}px`,
        fontSize: `${0.6 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.2)'
      }}>◈</div>
      <div style={{ 
        position: 'absolute', 
        bottom: `${6 * scaleFactor}px`, 
        right: `${6 * scaleFactor}px`,
        fontSize: `${0.6 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.2)'
      }}>◈</div>
      
      {/* Top rank */}
      <div style={{ 
        position: 'absolute', 
        top: `${12 * scaleFactor}px`, 
        left: `${12 * scaleFactor}px`,
        fontSize: `${1.4 * scaleFactor}rem`,
        color: suitColor,
        fontWeight: '300',
        letterSpacing: '1px',
        textShadow: `0 0 10px ${glowColor}`
      }}>{rank}</div>
      
      {/* Center mystical suit symbol using dc.Icon */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)'
      }}>
        {activeDc && (
          <activeDc.Icon 
            icon={suitIcons[suit] || 'sparkles'} 
            style={{ 
              fontSize: `${5 * scaleFactor}rem`, 
              color: suitColor,
              filter: `drop-shadow(0 0 ${20 * scaleFactor}px ${glowColor}) drop-shadow(0 0 ${40 * scaleFactor}px ${glowColor})`
            }} 
          />
        )}
      </div>
      
      {/* Bottom rank (rotated) */}
      <div style={{ 
        position: 'absolute', 
        bottom: `${12 * scaleFactor}px`, 
        right: `${12 * scaleFactor}px`, 
        transform: 'rotate(180deg)',
        fontSize: `${1.4 * scaleFactor}rem`,
        color: suitColor,
        fontWeight: '300',
        letterSpacing: '1px',
        textShadow: `0 0 10px ${glowColor}`
      }}>{rank}</div>
      
      {/* Subtle border glow */}
      <div style={{
        position: 'absolute',
        top: '3px',
        left: '3px',
        right: '3px',
        bottom: '3px',
        border: '1px solid rgba(155, 135, 245, 0.1)',
        borderRadius: `${10 * scaleFactor}px`,
        pointerEvents: 'none'
      }} />
    </div>
  );
}

function CardBack({ dc }) {
  const activeDc = dc || window.dc;
  const cardBackStyle = { 
    backgroundColor: '#0a0a0a',
    background: 'radial-gradient(ellipse at center, #1a1a1a 0%, #0a0a0a 100%)',
    border: '1px solid rgba(155, 135, 245, 0.3)', 
    borderRadius: cardBorderRadius, 
    width: cardWidth, 
    height: cardHeight, 
    boxSizing: 'border-box',
    boxShadow: cardBoxShadow,
    position: 'relative',
    overflow: 'hidden'
  };
  
  return (
    <div style={cardBackStyle}>
      {/* Geometric pattern overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0.08,
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent ${15 * scaleFactor}px, rgba(155, 135, 245, 0.15) ${15 * scaleFactor}px, rgba(155, 135, 245, 0.15) ${16 * scaleFactor}px),
          repeating-linear-gradient(90deg, transparent, transparent ${15 * scaleFactor}px, rgba(155, 135, 245, 0.15) ${15 * scaleFactor}px, rgba(155, 135, 245, 0.15) ${16 * scaleFactor}px)
        `
      }} />
      
      {/* Center mystical symbol */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: `${20 * scaleFactor}px`
      }}>
        {activeDc && (
          <activeDc.Icon 
            icon="sparkles" 
            style={{ 
              fontSize: `${4 * scaleFactor}rem`, 
              color: 'rgba(155, 135, 245, 0.4)',
              filter: 'drop-shadow(0 0 30px rgba(155, 135, 245, 0.3))'
            }} 
          />
        )}
        <div style={{
          display: 'flex',
          gap: `${8 * scaleFactor}px`,
          alignItems: 'center'
        }}>
          {activeDc && <activeDc.Icon icon="circle" style={{ fontSize: `${0.4 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.3)' }} />}
          {activeDc && <activeDc.Icon icon="circle" style={{ fontSize: `${0.4 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.3)' }} />}
          {activeDc && <activeDc.Icon icon="circle" style={{ fontSize: `${0.4 * scaleFactor}rem`, color: 'rgba(155, 135, 245, 0.3)' }} />}
        </div>
      </div>
      
      {/* Corner ornaments - simpler, cleaner */}
      <div style={{
        position: 'absolute',
        top: `${12 * scaleFactor}px`,
        left: `${12 * scaleFactor}px`,
        fontSize: `${0.7 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.25)'
      }}>◈</div>
      <div style={{
        position: 'absolute',
        top: `${12 * scaleFactor}px`,
        right: `${12 * scaleFactor}px`,
        fontSize: `${0.7 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.25)'
      }}>◈</div>
      <div style={{
        position: 'absolute',
        bottom: `${12 * scaleFactor}px`,
        left: `${12 * scaleFactor}px`,
        fontSize: `${0.7 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.25)'
      }}>◈</div>
      <div style={{
        position: 'absolute',
        bottom: `${12 * scaleFactor}px`,
        right: `${12 * scaleFactor}px`,
        fontSize: `${0.7 * scaleFactor}rem`,
        color: 'rgba(155, 135, 245, 0.25)'
      }}>◈</div>
      
      {/* Subtle inner border */}
      <div style={{
        position: 'absolute',
        top: '5px',
        left: '5px',
        right: '5px',
        bottom: '5px',
        border: '1px solid rgba(155, 135, 245, 0.15)',
        borderRadius: `${10 * scaleFactor}px`,
        pointerEvents: 'none'
      }} />
    </div>
  );
}

return { PlayingCard, CardBack, LoadingSpinner, cardWidth, cardHeight, cardBorderRadius };
