import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, MapPin, Clock, Calendar } from 'lucide-react';
import AmbientAudioControl from '../common/AmbientAudioControl';

export default function Navbar({ onOpenReserve }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['home', 'story', 'journey', 'menu', 'cafe-view', 'memories', 'visit'];
      const scrollY = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Our Story', href: '#story', id: 'story' },
    { label: 'Journey', href: '#journey', id: 'journey' },
    { label: 'Menu', href: '#menu', id: 'menu' },
    { label: 'The Café', href: '#cafe-view', id: 'cafe-view' },
    { label: 'Memories', href: '#memories', id: 'memories' },
    { label: 'Visit', href: '#visit', id: 'visit' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className="site-navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 900,
          transition: 'all var(--transition-normal)',
          background: isScrolled
            ? 'rgba(243, 230, 196, 0.92)'
            : 'linear-gradient(180deg, rgba(243, 230, 196, 0.8) 0%, rgba(243, 230, 196, 0) 100%)',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(185, 145, 75, 0.3)' : '1px solid transparent',
          boxShadow: isScrolled ? 'var(--shadow-warm-sm)' : 'none',
          padding: isScrolled ? '0.75rem 0' : '1.25rem 0'
        }}
      >
        <div className="section-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo inspired by musafir-logo.jpg */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="brand-logo"
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.4rem',
              color: 'var(--color-ink-brown)',
              textDecoration: 'none'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                lineHeight: 1,
                color: 'var(--color-ink-brown)',
                fontWeight: 600,
                letterSpacing: '0.01em'
              }}
            >
              Musafir Café
            </span>
            <Sparkles
              size={14}
              style={{
                color: 'var(--color-muted-gold)',
                transform: 'translateY(-8px)'
              }}
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  fontWeight: activeSection === link.id ? 600 : 400,
                  color: activeSection === link.id ? 'var(--color-terracotta)' : 'var(--color-ink-brown)',
                  position: 'relative',
                  padding: '0.25rem 0',
                  transition: 'color var(--transition-fast)'
                }}
              >
                {link.label}
                {activeSection === link.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: '15%',
                      width: '70%',
                      height: '2px',
                      background: 'var(--color-terracotta)',
                      borderRadius: '2px'
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Icons & Reserve Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="audio-control-wrapper">
              <AmbientAudioControl />
            </div>

            <button
              onClick={onOpenReserve}
              className="btn btn-primary reserve-cta-btn"
              style={{
                padding: '0.55rem 1.25rem',
                fontSize: '0.85rem'
              }}
            >
              <Calendar size={14} />
              <span>Reserve Table</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-hamburger"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              style={{
                display: 'none',
                padding: '0.5rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(243, 230, 196, 0.85)',
                border: '1px solid var(--color-warm-sand)',
                color: 'var(--color-ink-brown)'
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 890,
            background: 'rgba(76, 48, 37, 0.4)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="mobile-drawer-content parchment-card"
            style={{
              width: '82%',
              maxWidth: '340px',
              height: '100%',
              background: 'var(--color-paper-cream-light)',
              padding: '5rem 2rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-warm-xl)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-script)', fontSize: '2.2rem', color: 'var(--color-ink-brown)', marginBottom: '1.5rem' }}>
                Musafir Café ✦
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      color: activeSection === link.id ? 'var(--color-terracotta)' : 'var(--color-ink-brown)',
                      fontWeight: activeSection === link.id ? 700 : 500
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(185, 145, 75, 0.3)', paddingTop: '1.5rem' }}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReserve();
                }}
                className="btn btn-primary"
                style={{ width: '100%', marginBottom: '1rem' }}
              >
                <Calendar size={16} />
                Reserve a Table
              </button>

              <div style={{ fontSize: '0.82rem', color: 'rgba(76, 48, 37, 0.8)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                <Clock size={13} />
                8:00 AM – 10:00 PM (Daily)
              </div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(76, 48, 37, 0.8)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={13} />
                7 Wanderer’s Lane
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .reserve-cta-btn {
            display: none !important;
          }
          .mobile-hamburger {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
