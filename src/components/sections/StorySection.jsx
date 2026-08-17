import React from 'react';
import { Compass, BookOpen, Feather, Sparkles, Coffee, Heart, ArrowRight } from 'lucide-react';
import StampBadge from '../common/StampBadge';
import { storyPillars } from '../../data/storyData';

export default function StorySection({ onOpenFullStory }) {
  return (
    <section
      id="story"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: `
          linear-gradient(180deg, #FAF1D8 0%, var(--color-paper-cream) 40%, #EFE1BC 100%)
        `,
        overflow: 'hidden'
      }}
    >
      {/* Background Decorative SVG flourishes */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-5%',
          width: '350px',
          height: '350px',
          opacity: 0.12,
          pointerEvents: 'none',
          color: 'var(--color-muted-gold)'
        }}
      >
        <Compass size={350} strokeWidth={0.7} />
      </div>

      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>The Hearth & The Chronicle</span>
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>
            “Some places are found. <br />
            <span style={{ fontFamily: 'var(--font-script)', color: 'var(--color-terracotta)', fontWeight: 600 }}>
              Some places remember you.”
            </span>
          </h2>
          <p className="section-subtitle">
            An unhurried haven carved between the mountain ridges for travelers between destinations.
          </p>
        </div>

        {/* Story Card & Vertical Route Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: '3.5rem',
            alignItems: 'center'
          }}
          className="story-grid-responsive"
        >
          {/* Left Column: Large Parchment Story Card */}
          <div
            className="parchment-card"
            style={{
              padding: 'clamp(2rem, 4vw, 3.25rem)',
              border: '1.5px solid rgba(185, 145, 75, 0.4)',
              background: 'rgba(255, 252, 245, 0.9)',
              position: 'relative'
            }}
          >
            {/* Top Right Vintage Stamp */}
            <div style={{ position: 'absolute', top: '-20px', right: '20px' }}>
              <StampBadge text="MUSAFIR ARCHIVES" subtext="SANCTUARY" date="VOL. 1" size={76} rotation={12} color="var(--color-coffee-brown)" />
            </div>

            {/* Decorative Drop Cap & Lead Story Paragraph */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Compass size={22} style={{ color: 'var(--color-terracotta)' }} />
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-coffee-brown)' }}>
                Chapter I • The Threshold
              </span>
            </div>

            <p style={{ fontSize: '1.12rem', lineHeight: 1.8, marginBottom: '1.35rem', color: 'var(--color-ink-dark)' }}>
              <span
                style={{
                  float: 'left',
                  fontSize: '3.8rem',
                  lineHeight: '0.8',
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-terracotta)',
                  paddingRight: '0.65rem',
                  paddingTop: '0.2rem',
                  fontWeight: 700
                }}
              >
                M
              </span>
              usafir Café was never designed to be an ordinary roadside stop. Built on a gentle pine slope where travelers, poets, and dreamers converge, it is a living room for the world’s restless feet.
            </p>

            <p style={{ fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.35rem', color: 'rgba(76, 48, 37, 0.9)' }}>
              Here, there are no clocks ticking on the wooden beams. Coffee is brewed with the patience of mountain rain, and chai is steeped over slow coals with fresh hill spices. Strangers arrive with heavy backpacks and leave with lightened hearts, having shared a quiet table or a forgotten book.
            </p>

            <p style={{ fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2rem', color: 'rgba(76, 48, 37, 0.9)', fontStyle: 'italic' }}>
              “We believe that a traveler’s truest home is not a place with walls, but any corner where they are listened to without judgment.”
            </p>

            {/* Story Card Actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(185, 145, 75, 0.25)', paddingTop: '1.5rem' }}>
              <button
                onClick={onOpenFullStory}
                className="btn btn-primary"
                style={{
                  padding: '0.75rem 1.65rem',
                  fontSize: '0.92rem'
                }}
              >
                <BookOpen size={16} />
                <span>Read Full Chronicle</span>
                <ArrowRight size={14} />
              </button>

              <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.4rem', color: 'var(--color-coffee-brown)' }}>
                ~ The Keepers of Musafir
              </div>
            </div>
          </div>

          {/* Right Column: Hand-drawn Vertical Route Line & 3 Philosophical Pillars */}
          <div style={{ position: 'relative' }}>
            {/* Vertical Route Line with dashed styling */}
            <div
              style={{
                position: 'absolute',
                top: '30px',
                bottom: '30px',
                left: '23px',
                width: '2px',
                background: 'repeating-linear-gradient(to bottom, var(--color-muted-gold) 0, var(--color-muted-gold) 6px, transparent 6px, transparent 12px)',
                zIndex: 1
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 2 }}>
              {storyPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="parchment-card"
                  style={{
                    padding: '1.5rem 1.5rem 1.5rem 4rem',
                    background: 'rgba(250, 244, 229, 0.85)',
                    position: 'relative'
                  }}
                >
                  {/* Step Node Marker */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '10px',
                      top: '1.5rem',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'var(--color-ink-brown)',
                      color: 'var(--color-paper-cream)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-serif)',
                      border: '2px solid var(--color-warm-sand)',
                      boxShadow: '0 2px 8px rgba(76, 48, 37, 0.2)'
                    }}
                  >
                    {pillar.number}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      color: 'var(--color-ink-dark)',
                      marginBottom: '0.45rem'
                    }}
                  >
                    {pillar.title}
                  </h3>

                  <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'rgba(76, 48, 37, 0.85)' }}>
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .story-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
