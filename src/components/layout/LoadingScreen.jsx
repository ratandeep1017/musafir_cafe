import React, { useState, useEffect } from 'react';
import { Compass, Sparkles } from 'lucide-react';

export default function LoadingScreen({ onLoaded }) {
  const [visible, setVisible] = useState(true);
  const [progressText, setProgressText] = useState('Finding the next stop...');
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setProgress(50);
      setProgressText('Grinding mountain coffee beans...');
    }, 350);

    const timer2 = setTimeout(() => {
      setProgress(85);
      setProgressText('Kindling the hearth lamps...');
    }, 700);

    const timer3 = setTimeout(() => {
      setProgress(100);
      setProgressText('Welcome to Musafir.');
    }, 1050);

    const timer4 = setTimeout(() => {
      setVisible(false);
      if (onLoaded) onLoaded();
    }, 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onLoaded]);

  if (!visible) return null;

  return (
    <div
      className="loading-screen"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'var(--color-paper-cream)',
        backgroundImage: `
          radial-gradient(circle at 50% 40%, rgba(250, 244, 229, 0.95) 0%, rgba(243, 230, 196, 0.9) 60%, rgba(215, 189, 131, 0.5) 100%)
        `,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: progress === 100 ? 0.95 : 1
      }}
    >
      {/* Decorative Rotating Compass */}
      <div 
        style={{ 
          position: 'relative', 
          marginBottom: '1.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div 
          className="anim-rotate-slow"
          style={{
            width: '74px',
            height: '74px',
            borderRadius: '50%',
            border: '2px dashed var(--color-muted-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-terracotta)',
            boxShadow: '0 0 25px rgba(185, 145, 75, 0.25)'
          }}
        >
          <Compass size={36} strokeWidth={1.5} />
        </div>
        <div 
          className="anim-twinkle"
          style={{
            position: 'absolute',
            top: '-6px',
            right: '-6px',
            color: 'var(--color-muted-gold)'
          }}
        >
          <Sparkles size={20} />
        </div>
      </div>

      {/* Handwritten Brand Title */}
      <div 
        style={{
          fontFamily: 'var(--font-script)',
          fontSize: 'clamp(2.8rem, 7vw, 4.2rem)',
          color: 'var(--color-ink-brown)',
          lineHeight: 1.1,
          textAlign: 'center',
          marginBottom: '0.4rem',
          letterSpacing: '0.02em',
          textShadow: '0 2px 10px rgba(107, 64, 45, 0.15)'
        }}
      >
        Musafir Café
      </div>

      <div 
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '0.95rem',
          fontStyle: 'italic',
          color: 'var(--color-coffee-brown)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          opacity: 0.85
        }}
      >
        A Sanctuary for Wanderers
      </div>

      {/* Tactile Progress Bar */}
      <div 
        style={{
          width: '240px',
          height: '3px',
          background: 'rgba(76, 48, 37, 0.12)',
          borderRadius: '4px',
          overflow: 'hidden',
          marginBottom: '1rem',
          position: 'relative'
        }}
      >
        <div 
          style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--color-muted-gold) 0%, var(--color-terracotta) 100%)',
            transition: 'width 0.4s ease-out'
          }}
        />
      </div>

      {/* Status Text */}
      <div 
        style={{
          fontFamily: 'var(--font-handwriting)',
          fontSize: '1.25rem',
          color: 'var(--color-ink-brown)',
          minHeight: '1.8rem',
          textAlign: 'center'
        }}
      >
        {progressText}
      </div>
    </div>
  );
}
