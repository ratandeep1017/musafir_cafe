import React from 'react';
import { X, BookOpen, Feather, Compass, Sparkles } from 'lucide-react';
import StampBadge from './StampBadge';

export default function FullStoryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(50, 31, 23, 0.7)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="parchment-card"
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--color-paper-cream-light)',
          border: '2px solid rgba(185, 145, 75, 0.5)',
          boxShadow: 'var(--shadow-warm-xl)',
          padding: 'clamp(2rem, 4vw, 3rem)',
          position: 'relative',
          borderRadius: 'var(--radius-lg)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'rgba(76, 48, 37, 0.1)',
            color: 'var(--color-ink-brown)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none'
          }}
          aria-label="Close story chronicle"
        >
          <X size={18} />
        </button>

        {/* Modal Content Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem', borderBottom: '1px solid rgba(185, 145, 75, 0.3)', paddingBottom: '1.5rem' }}>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.4rem', color: 'var(--color-terracotta)', marginBottom: '0.25rem' }}>
            The Full Chronicle ✦
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--color-ink-dark)' }}>
            The Story of Musafir Café
          </h2>
          <div style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'rgba(76, 48, 37, 0.75)' }}>
            Written by the first travelers who stayed through the winter of 2012
          </div>
        </div>

        {/* Story Body with Chapters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--color-ink-dark)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>
              I. The Discovery on the Ridge
            </h3>
            <p>
              It began when a traveler seeking shelter from a sudden November snowfall stumbled upon an abandoned timber cottage overlooking the valley. Inside was a brass kettle, a stack of dry cedar firewood, and an old iron stove. After lighting a fire and brewing tea from wild herbs collected on the trail, another wanderer knocked on the door. By midnight, four strangers were sitting together, exchanging bread, apples, and the stories of where they had been.
            </p>
          </div>

          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>
              II. The Code of the Open Table
            </h3>
            <p>
              When spring arrived, none of the travelers wanted the hearth to go cold. Together, they repaired the verandah, hung the prayer flags to catch the mountain wind, and built the tall pine bookshelf. They created a single rule that still stands today: <em>“No traveler sits as a stranger. If a table is shared, a memory must be traded.”</em>
            </p>
          </div>

          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>
              III. Why We Brew Slowly
            </h3>
            <p>
              In a world that demands haste, Musafir is dedicated to the slow arts. We grind our coffee beans by hand with stone and brass. We allow our chai decoction to steep until the clay kulhad warms your fingers through the chill. We believe the pause is not lost time; it is where life happens.
            </p>
          </div>
        </div>

        {/* Modal Footer Stamp */}
        <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(185, 145, 75, 0.3)', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <StampBadge text="ARCHIVE SEAL" subtext="AUTHENTIC" date="2026" size={68} rotation={-4} color="var(--color-muted-gold)" />
          
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.6rem', fontSize: '0.9rem' }}
          >
            <span>Close Chronicle</span>
          </button>
        </div>

      </div>
    </div>
  );
}
