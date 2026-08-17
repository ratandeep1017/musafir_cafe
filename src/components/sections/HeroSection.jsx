import React, { useState, useEffect, useRef } from 'react';
import { Compass, Sparkles, Coffee, ArrowDown, BookOpen, MapPin, Luggage } from 'lucide-react';
import HeroScene3D from '../3d/HeroScene3D';
import StampBadge from '../common/StampBadge';

export default function HeroSection({ onOpenReserve }) {
  const mousePos = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mousePos.current = { x, y };
      setMouseOffset({ x, y });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      scrollProgress.current = Math.min(scrollY / heroHeight, 1);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '6rem',
        paddingBottom: '4rem',
        background: `
          radial-gradient(ellipse at 50% 15%, #FAF1D8 0%, #F3E6C4 50%, #E3D1A2 100%)
        `
      }}
    >
      {/* Layer 0: Three.js 3D Fireflies & Interactive Particle Field */}
      <HeroScene3D mousePos={mousePos} scrollProgress={scrollProgress} />

      {/* Layer 1: Illustrated Sky, Distant Mist & Floating Warm Sun */}
      <div
        className="hero-sun-glow"
        style={{
          position: 'absolute',
          top: '8%',
          left: `calc(50% + ${mouseOffset.x * 25}px)`,
          transform: 'translateX(-50%)',
          width: 'clamp(280px, 45vw, 550px)',
          height: 'clamp(280px, 45vw, 550px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 238, 180, 0.7) 0%, rgba(215, 189, 131, 0.3) 50%, transparent 75%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'left 0.2s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      />

      {/* Layer 2: Illustrated Distant Mountain Contours (SVG) */}
      <div
        className="hero-mountains-layer"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '42%',
          pointerEvents: 'none',
          zIndex: 2,
          transform: `translateY(${mouseOffset.y * -8}px)`,
          transition: 'transform 0.2s ease-out',
          opacity: 0.85
        }}
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          {/* Far ridge */}
          <path
            d="M0,160 C320,80 500,180 720,110 C960,30 1150,140 1440,90 L1440,320 L0,320 Z"
            fill="#78856C"
            fillOpacity="0.25"
          />
          {/* Mid ridge */}
          <path
            d="M0,210 C280,150 480,240 760,180 C1040,120 1260,230 1440,170 L1440,320 L0,320 Z"
            fill="#263B32"
            fillOpacity="0.3"
          />
          {/* Near tea-garden slope */}
          <path
            d="M0,260 C360,210 640,280 980,230 C1220,195 1350,260 1440,240 L1440,320 L0,320 Z"
            fill="#6B402D"
            fillOpacity="0.18"
          />
        </svg>
      </div>

      {/* Hero Content Container (Layer 5: Foreground) */}
      <div
        className="section-container"
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '920px'
        }}
      >
        {/* Vintage Header Tag with Travel Compass */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.45rem 1.25rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(243, 230, 196, 0.85)',
            border: '1.5px solid var(--color-warm-sand)',
            boxShadow: '0 4px 12px rgba(76, 48, 37, 0.08)',
            marginBottom: '1.5rem',
            backdropFilter: 'blur(8px)',
            transform: `translateY(${mouseOffset.y * -4}px)`
          }}
        >
          <Compass size={16} className="anim-rotate-slow" style={{ color: 'var(--color-terracotta)' }} />
          <span
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: '1.3rem',
              color: 'var(--color-ink-brown)',
              letterSpacing: '0.04em'
            }}
          >
            A Sanctuary for Wandering Souls
          </span>
          <Sparkles size={14} style={{ color: 'var(--color-muted-gold)' }} />
        </div>

        {/* Hero Headline */}
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6.5vw, 5rem)',
            lineHeight: 1.12,
            color: 'var(--color-ink-dark)',
            marginBottom: '1.5rem',
            fontWeight: 700,
            textShadow: '0 2px 14px rgba(243, 230, 196, 0.8)',
            letterSpacing: '-0.02em'
          }}
        >
          “Every journey needs <br className="hidden-mobile" />
          <span
            style={{
              fontFamily: 'var(--font-script)',
              fontWeight: 600,
              color: 'var(--color-terracotta)',
              display: 'inline-block',
              padding: '0 0.2rem'
            }}
          >
            a place to pause.”
          </span>
        </h1>

        {/* Supporting Copy */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
            lineHeight: 1.7,
            color: 'rgba(76, 48, 37, 0.9)',
            maxWidth: '720px',
            marginBottom: '2.5rem',
            textShadow: '0 1px 4px rgba(255, 255, 255, 0.6)'
          }}
        >
          Welcome to <strong style={{ color: 'var(--color-ink-dark)', fontWeight: 600 }}>Musafir Café</strong> — a warm corner for wandering minds, unfinished stories, and conversations that stay with you.
        </p>

        {/* Interactive CTA Buttons */}
        <div
          className="hero-cta-group"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '1.25rem',
            marginBottom: '3.5rem'
          }}
        >
          <button
            onClick={() => scrollToSection('cafe-view')}
            className="btn btn-primary"
            style={{
              padding: '0.95rem 2.25rem',
              fontSize: '1.05rem'
            }}
          >
            <BookOpen size={18} />
            <span>Explore the Café</span>
          </button>

          <button
            onClick={() => scrollToSection('menu')}
            className="btn btn-secondary"
            style={{
              padding: '0.95rem 2.25rem',
              fontSize: '1.05rem'
            }}
          >
            <Coffee size={18} />
            <span>View the Menu</span>
          </button>

          <button
            onClick={onOpenReserve}
            className="btn btn-gold"
            style={{
              padding: '0.95rem 1.85rem',
              fontSize: '1.02rem'
            }}
          >
            <Luggage size={18} />
            <span>Book Your Table</span>
          </button>
        </div>

        {/* Floating Decorative Journey Elements */}
        <div
          className="hero-pills"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2.5rem',
            flexWrap: 'wrap',
            opacity: 0.9
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-ink-brown)' }}>
            <span style={{ fontSize: '1.2rem' }}>☕</span>
            <span>Slow-Dripped Hill Brews</span>
          </div>

          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-muted-gold)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-ink-brown)' }}>
            <span style={{ fontSize: '1.2rem' }}>📖</span>
            <span>Open Library of Wanderers</span>
          </div>

          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-muted-gold)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-ink-brown)' }}>
            <span style={{ fontSize: '1.2rem' }}>⛰️</span>
            <span>Mist-Lined Valley Views</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          onClick={() => scrollToSection('story')}
          style={{
            marginTop: '3.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            color: 'var(--color-coffee-brown)',
            transition: 'transform var(--transition-fast)'
          }}
          className="anim-float"
        >
          <span
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: '1.15rem',
              letterSpacing: '0.04em'
            }}
          >
            Scroll to begin the journey
          </span>
          <ArrowDown size={18} style={{ color: 'var(--color-terracotta)' }} />
        </div>
      </div>
    </section>
  );
}
