import React, { useState } from 'react';
import { Compass, Coffee, MessageCircle, Navigation, MapPin, Sparkles, Clock, Quote } from 'lucide-react';
import { journeyStops } from '../../data/storyData';
import StampBadge from '../common/StampBadge';

export default function JourneyMapSection() {
  const [selectedStop, setSelectedStop] = useState(0);

  return (
    <section
      id="journey"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: `
          radial-gradient(ellipse at 50% 50%, #FAF1D8 0%, #EFE1BC 60%, #E0CEA0 100%)
        `,
        overflow: 'hidden'
      }}
    >
      {/* Decorative Vintage Topographic Contours / Map Grids */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage: `
            radial-gradient(circle, var(--color-ink-brown) 1px, transparent 1px),
            linear-gradient(to right, rgba(107, 64, 45, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(107, 64, 45, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px, 96px 96px, 96px 96px',
          pointerEvents: 'none'
        }}
      />

      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>The Illustrated Itinerary</span>
          </div>
          <h2 className="section-title">
            The Three Stops of Every Wanderer
          </h2>
          <p className="section-subtitle">
            A route mapped not by kilometers, but by conversations, stillness, and dawn over the valley.
          </p>
        </div>

        {/* Interactive SVG Winding Route Line */}
        <div style={{ position: 'relative', marginBottom: '3.5rem' }}>
          <div
            className="parchment-card"
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              background: 'rgba(255, 252, 245, 0.95)',
              border: '2px solid rgba(185, 145, 75, 0.4)',
              boxShadow: 'var(--shadow-warm-lg)'
            }}
          >
            {/* Top Map Bar with Compass & Map coordinates */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                borderBottom: '1px solid rgba(185, 145, 75, 0.25)',
                paddingBottom: '1rem',
                marginBottom: '2rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Compass size={24} className="anim-rotate-slow" style={{ color: 'var(--color-terracotta)' }} />
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.08em', color: 'var(--color-ink-dark)' }}>
                  EXPEDITION ROUTE • SECTOR 7-B
                </span>
              </div>

              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'var(--color-coffee-brown)', display: 'flex', gap: '1rem' }}>
                <span>LAT: 31°06'17" N</span>
                <span>•</span>
                <span>LON: 77°10'24" E</span>
                <span>•</span>
                <span>ALT: 2,140 M</span>
              </div>
            </div>

            {/* Visual 3-Step Milestone Buttons */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                position: 'relative'
              }}
              className="journey-steps-grid"
            >
              {journeyStops.map((stop, idx) => {
                const isSelected = selectedStop === idx;
                return (
                  <div
                    key={stop.step}
                    onClick={() => setSelectedStop(idx)}
                    className="parchment-card"
                    style={{
                      padding: '1.75rem 1.25rem',
                      cursor: 'pointer',
                      background: isSelected
                        ? 'linear-gradient(145deg, #FFF8E8 0%, #F5E9CC 100%)'
                        : 'rgba(250, 244, 229, 0.65)',
                      border: isSelected
                        ? '2px solid var(--color-terracotta)'
                        : '1px solid rgba(185, 145, 75, 0.3)',
                      transform: isSelected ? 'translateY(-6px)' : 'none',
                      boxShadow: isSelected ? 'var(--shadow-warm-md)' : 'none',
                      transition: 'all var(--transition-normal)',
                      position: 'relative'
                    }}
                  >
                    {/* Top indicator tag */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: isSelected ? 'var(--color-terracotta)' : 'var(--color-coffee-brown)'
                        }}
                      >
                        Stop {stop.step}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-sans)',
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          background: isSelected ? 'var(--color-ink-brown)' : 'rgba(76, 48, 37, 0.1)',
                          color: isSelected ? 'var(--color-paper-cream)' : 'var(--color-ink-brown)'
                        }}
                      >
                        {stop.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.25rem',
                        color: 'var(--color-ink-dark)',
                        marginBottom: '0.35rem'
                      }}
                    >
                      {stop.title}
                    </h3>

                    <div
                      style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '1.15rem',
                        color: 'var(--color-coffee-brown)',
                        marginBottom: '0.75rem'
                      }}
                    >
                      {stop.subtitle}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'rgba(76, 48, 37, 0.7)' }}>
                      <Clock size={13} />
                      <span>{stop.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Stop Highlight Detail Card */}
            <div
              style={{
                marginTop: '2.5rem',
                padding: '2rem',
                background: 'linear-gradient(135deg, rgba(255, 252, 245, 0.98) 0%, rgba(243, 230, 196, 0.8) 100%)',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--color-warm-sand)',
                boxShadow: 'var(--shadow-inset-parchment)',
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 0.8fr)',
                gap: '2rem',
                alignItems: 'center'
              }}
              className="journey-detail-grid"
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-terracotta)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  <Sparkles size={14} />
                  <span>Vignette {journeyStops[selectedStop].step} • {journeyStops[selectedStop].title}</span>
                </div>

                <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-ink-dark)', marginBottom: '1.25rem' }}>
                  {journeyStops[selectedStop].description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1rem',
                    color: 'var(--color-coffee-brown)',
                    background: 'rgba(215, 189, 131, 0.25)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--radius-sm)',
                    borderLeft: '3px solid var(--color-terracotta)'
                  }}
                >
                  <Quote size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0 }} />
                  <span>{journeyStops[selectedStop].quote}</span>
                </div>
              </div>

              {/* Right Vintage Passport Stamp Visual */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <StampBadge
                  text={journeyStops[selectedStop].title}
                  subtext={journeyStops[selectedStop].time}
                  date="CHECKPOINT"
                  size={105}
                  rotation={selectedStop * 7 - 5}
                  color="var(--color-terracotta)"
                />
                <span style={{ fontSize: '0.8rem', color: 'rgba(76, 48, 37, 0.7)', fontStyle: 'italic' }}>
                  Stamped in the traveler’s logbook
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 860px) {
          .journey-steps-grid {
            grid-template-columns: 1fr !important;
          }
          .journey-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
