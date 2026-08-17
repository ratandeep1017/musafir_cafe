import React, { useState } from 'react';
import { Sparkles, ArrowUp, Send, Heart, Compass, MapPin, Mail, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Footer({ onOpenReserve }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.85 },
      colors: ['#D7BD83', '#A45E42', '#78856C', '#F3E6C4']
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, var(--color-paper-cream) 0%, #E2CF9F 100%)',
        borderTop: '1.5px solid rgba(185, 145, 75, 0.35)',
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        position: 'relative',
        zIndex: 10,
        overflow: 'hidden'
      }}
    >
      <div className="section-container">
        
        {/* Main 4-Column Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem'
          }}
        >
          {/* Column 1: Brand & Philosophy */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: '2.5rem',
                color: 'var(--color-ink-brown)',
                lineHeight: 1,
                marginBottom: '0.75rem',
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.3rem'
              }}
            >
              Musafir Café
              <Sparkles size={14} style={{ color: 'var(--color-muted-gold)' }} />
            </div>

            <p style={{ fontSize: '0.95rem', color: 'rgba(76, 48, 37, 0.85)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              A sanctuary nestled in the misty hillside for wandering minds, quiet readers, and stories that outlive the road.
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-script)',
                fontSize: '1.15rem',
                color: 'var(--color-terracotta)'
              }}
            >
              <span>“Come alone. Leave with a story.”</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-dark)', marginBottom: '1.25rem' }}>
              The Wayfarer’s Map
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Our Story & Philosophy', href: '#story' },
                { label: 'The Journey Stops', href: '#journey' },
                { label: 'Signature Menu & Brews', href: '#menu' },
                { label: 'Illustrated Café View', href: '#cafe-view' },
                { label: 'Memory Postcards', href: '#memories' },
                { label: 'Hours & Directions', href: '#visit' }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontSize: '0.92rem',
                      color: 'rgba(76, 48, 37, 0.8)',
                      transition: 'color var(--transition-fast)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-terracotta)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(76, 48, 37, 0.8)')}
                  >
                    <span>→</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Timings */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-dark)', marginBottom: '1.25rem' }}>
              Finding the Sanctuary
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', color: 'rgba(76, 48, 37, 0.85)' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <MapPin size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '3px' }} />
                <span>7 Wanderer’s Lane, Near the Old Banyan Tree, Hillside Ridge</span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Clock size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div>Mon–Fri: 8:00 AM – 10:00 PM</div>
                  <div>Sat–Sun: 9:00 AM – 11:00 PM</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Mail size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '3px' }} />
                <span>hello@musafircafe.example</span>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Postcard */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-dark)', marginBottom: '0.75rem' }}>
              Dispatches from Musafir
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'rgba(76, 48, 37, 0.8)', marginBottom: '1rem' }}>
              Receive monthly literary postcards, seasonal brew recipes, and stories from fellow travelers.
            </p>

            {subscribed ? (
              <div
                className="parchment-card"
                style={{
                  padding: '1rem',
                  textAlign: 'center',
                  background: 'rgba(250, 244, 229, 0.95)',
                  border: '1px solid var(--color-muted-gold)'
                }}
              >
                <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.25rem', color: 'var(--color-terracotta)', marginBottom: '0.25rem' }}>
                  Postcard Sent! ✉️
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-ink-brown)' }}>
                  Look for our mountain seal in your inbox.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    required
                    placeholder="your.ink@journey.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem 2.5rem 0.7rem 1rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--color-warm-sand)',
                      background: 'rgba(255, 255, 255, 0.7)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem',
                      color: 'var(--color-ink-dark)'
                    }}
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    style={{
                      position: 'absolute',
                      right: '4px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'var(--color-ink-brown)',
                      color: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none'
                    }}
                  >
                    <Send size={14} />
                  </button>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'rgba(76, 48, 37, 0.6)', fontStyle: 'italic' }}>
                  No spam. Only quiet mountain words.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(185, 145, 75, 0.25)',
            paddingTop: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'rgba(76, 48, 37, 0.7)'
          }}
        >
          <div>
            © {new Date().getFullYear()} Musafir Café. An original creative interpretation of journeys, memory, and mountain sanctuaries.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span>Handcrafted with warmth & coffee</span>
            <button
              onClick={scrollToTop}
              className="btn btn-secondary"
              style={{
                padding: '0.4rem 0.85rem',
                fontSize: '0.78rem',
                borderRadius: 'var(--radius-full)'
              }}
              title="Return to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
