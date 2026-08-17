import React from 'react';

export default function StampBadge({ 
  text = 'MUSAFIR CAFÉ', 
  subtext = 'ESTD. MOUNTAINS', 
  date = '2026', 
  color = 'var(--color-terracotta)',
  rotation = -8,
  size = 80
}) {
  return (
    <div
      className="vintage-stamp"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        border: `2px dashed ${color}`,
        borderRadius: '50%',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px',
        transform: `rotate(${rotation}deg)`,
        color: color,
        userSelect: 'none',
        pointerEvents: 'none',
        boxShadow: `0 0 0 4px rgba(243, 230, 196, 0.6), inset 0 0 0 2px rgba(215, 189, 131, 0.3)`,
        background: 'rgba(243, 230, 196, 0.4)',
        backdropFilter: 'blur(2px)'
      }}
      aria-hidden="true"
    >
      <span style={{ 
        fontSize: `${size * 0.1}px`, 
        fontWeight: 700, 
        letterSpacing: '0.12em', 
        textTransform: 'uppercase',
        fontFamily: 'var(--font-serif)',
        lineHeight: 1.1,
        textAlign: 'center'
      }}>
        {text}
      </span>
      <div style={{ 
        width: '70%', 
        height: '1px', 
        background: color, 
        margin: '2px 0',
        opacity: 0.7 
      }} />
      <span style={{ 
        fontSize: `${size * 0.085}px`, 
        letterSpacing: '0.08em', 
        fontFamily: 'var(--font-sans)',
        opacity: 0.9 
      }}>
        {date}
      </span>
      <span style={{ 
        fontSize: `${size * 0.075}px`, 
        letterSpacing: '0.05em', 
        fontFamily: 'var(--font-script)',
        color: 'var(--color-coffee-brown)'
      }}>
        {subtext}
      </span>
    </div>
  );
}
