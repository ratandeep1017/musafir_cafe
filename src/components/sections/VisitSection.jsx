import React, { useState } from 'react';
import { MapPin, Clock, Calendar, Mail, Compass, Navigation, Phone, Sparkles, Check, ArrowRight } from 'lucide-react';
import StampBadge from '../common/StampBadge';

export default function VisitSection({ onOpenReserve }) {
  const [showDirections, setShowDirections] = useState(false);

  return (
    <section
      id="visit"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: `
          radial-gradient(ellipse at 50% 30%, #FAF1D8 0%, #EFE1BC 60%, #E2CF9F 100%)
        `,
        overflow: 'hidden'
      }}
    >
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>The Crossroads & Coordinates</span>
          </div>
          <h2 className="section-title">
            “Your next pause is closer than you think.”
          </h2>
          <p className="section-subtitle">
            Find us by following the smell of roasted cardamom past the ridge.
          </p>
        </div>

        {/* 2-Column Visit Card & Illustrated Map Panel */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
            gap: '3rem',
            alignItems: 'stretch'
          }}
          className="visit-grid-responsive"
        >
          {/* Left Column: Hours, Address & Actions */}
          <div
            className="parchment-card"
            style={{
              padding: 'clamp(2rem, 3.5vw, 3rem)',
              background: 'rgba(255, 252, 245, 0.95)',
              border: '1.5px solid rgba(185, 145, 75, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              {/* Location Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(164, 94, 66, 0.15)', color: 'var(--color-terracotta)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-ink-dark)' }}>
                    7 Wanderer’s Lane
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(76, 48, 37, 0.75)' }}>
                    Near the Old Banyan Tree, Hillside Ridge
                  </div>
                </div>
              </div>

              {/* Opening Hours Box */}
              <div
                style={{
                  background: 'rgba(243, 230, 196, 0.5)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  border: '1px solid var(--color-warm-sand)',
                  marginBottom: '1.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--color-ink-dark)', fontWeight: 600, fontSize: '0.92rem' }}>
                  <Clock size={16} style={{ color: 'var(--color-terracotta)' }} />
                  <span>Sanctuary Hours</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'rgba(76, 48, 37, 0.9)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(185, 145, 75, 0.3)', paddingBottom: '0.35rem' }}>
                    <span>Monday – Friday:</span>
                    <strong style={{ color: 'var(--color-ink-dark)' }}>8:00 AM – 10:00 PM</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Saturday – Sunday:</span>
                    <strong style={{ color: 'var(--color-terracotta)' }}>9:00 AM – 11:00 PM</strong>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: 'rgba(76, 48, 37, 0.85)', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Mail size={15} style={{ color: 'var(--color-terracotta)' }} />
                  <span>hello@musafircafe.example</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Compass size={15} style={{ color: 'var(--color-terracotta)' }} />
                  <span>Walk-ins are warmly welcomed at all hours.</span>
                </div>
              </div>
            </div>

            {/* CTAs & Signoff */}
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <button
                  onClick={onOpenReserve}
                  className="btn btn-primary"
                  style={{
                    flex: 1,
                    padding: '0.85rem 1.5rem',
                    fontSize: '0.95rem'
                  }}
                >
                  <Calendar size={16} />
                  <span>Reserve a Table</span>
                </button>

                <button
                  onClick={() => setShowDirections(!showDirections)}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.5rem',
                    fontSize: '0.95rem'
                  }}
                >
                  <Navigation size={16} />
                  <span>{showDirections ? 'Hide Guide' : 'Get Directions'}</span>
                </button>
              </div>

              {/* Small Note */}
              <div
                style={{
                  textAlign: 'center',
                  fontFamily: 'var(--font-script)',
                  fontSize: '1.3rem',
                  color: 'var(--color-terracotta)',
                  borderTop: '1px solid rgba(185, 145, 75, 0.25)',
                  paddingTop: '1rem'
                }}
              >
                “Come alone. Leave with a story.”
              </div>
            </div>
          </div>

          {/* Right Column: Illustrated Map-Style Panel */}
          <div
            className="parchment-card"
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              background: 'linear-gradient(135deg, #FFF8E8 0%, #F5E9CC 100%)',
              border: '2px solid rgba(185, 145, 75, 0.45)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '440px'
            }}
          >
            {/* Top Stamp Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-coffee-brown)' }}>
                  CARTOGRAPHIC SURVEY • HILL DISTRICT
                </div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-ink-dark)' }}>
                  The Trail to Wanderer’s Lane
                </h4>
              </div>

              <StampBadge
                text="WAYFARER"
                subtext="APPROVED"
                date="MAP 07"
                size={70}
                rotation={-6}
                color="var(--color-deep-forest)"
              />
            </div>

            {/* Stylized Illustrated Map Graphic */}
            <div
              style={{
                margin: '1.5rem 0',
                height: '240px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(243, 230, 196, 0.65)',
                border: '1.5px solid var(--color-warm-sand)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* SVG Map Illustration */}
              <svg viewBox="0 0 400 240" style={{ width: '100%', height: '100%' }}>
                {/* Winding trail */}
                <path
                  d="M30,210 Q90,140 180,160 T320,80 T370,30"
                  stroke="var(--color-terracotta)"
                  strokeWidth="3"
                  strokeDasharray="6,4"
                  fill="none"
                />

                {/* Secondary side trail */}
                <path
                  d="M180,160 Q240,210 310,190"
                  stroke="var(--color-muted-gold)"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                  fill="none"
                />

                {/* Landmarks */}
                {/* 1. Highway Junction */}
                <circle cx="30" cy="210" r="5" fill="var(--color-ink-brown)" />
                <text x="40" y="215" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif" fill="var(--color-ink-dark)">
                  Valley Highway
                </text>

                {/* 2. Old Banyan Tree */}
                <circle cx="180" cy="160" r="8" fill="#78856C" />
                <text x="195" y="165" fontSize="10" fontFamily="'Playfair Display', serif" fontWeight="600" fill="var(--color-deep-forest)">
                  🌳 Old Banyan Tree
                </text>

                {/* 3. Pine Ridge Viewpoint */}
                <circle cx="310" cy="190" r="4" fill="var(--color-coffee-brown)" />
                <text x="320" y="195" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif" fill="var(--color-ink-brown)">
                  Pine Viewpoint
                </text>

                {/* 4. Musafir Café Destination */}
                <g transform="translate(320, 80)">
                  <circle cx="0" cy="0" r="14" fill="var(--color-terracotta)" />
                  <circle cx="0" cy="0" r="18" fill="none" stroke="var(--color-terracotta)" strokeWidth="1.5" strokeDasharray="3,2" className="anim-rotate-slow" />
                  <text x="0" y="4" textAnchor="middle" fontSize="11" fill="#FFF">☕</text>
                  <text x="25" y="4" fontSize="12" fontFamily="'Playfair Display', serif" fontWeight="700" fill="var(--color-terracotta)">
                    Musafir Café
                  </text>
                </g>
              </svg>
            </div>

            {/* Step-by-Step Directions Accordion */}
            {showDirections ? (
              <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-warm-sand)', fontSize: '0.85rem', color: 'rgba(76, 48, 37, 0.9)' }}>
                <div style={{ fontWeight: 700, color: 'var(--color-ink-dark)', marginBottom: '0.4rem' }}>
                  Wayfarer’s Guide:
                </div>
                <ol style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  <li>Take the Ridge Bus from the town center towards the Upper Pines.</li>
                  <li>Alight at the <em>Old Banyan Tree</em> milestone marker.</li>
                  <li>Walk 150 paces up Wanderer’s Lane; look for the wooden chalet with colorful flags.</li>
                </ol>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: 'rgba(76, 48, 37, 0.75)' }}>
                <span>Coordinates: 31°06'17" N, 77°10'24" E</span>
                <span style={{ color: 'var(--color-terracotta)', fontWeight: 600 }}>Elevation 2,140m</span>
              </div>
            )}

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .visit-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
