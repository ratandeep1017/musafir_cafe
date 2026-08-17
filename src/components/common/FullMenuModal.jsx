import React from 'react';
import { X, Coffee, Feather, Utensils, Sparkles, Check, Plus } from 'lucide-react';
import { menuItems } from '../../data/menuData';

export default function FullMenuModal({ isOpen, onClose, onAddItemToTray }) {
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
          maxWidth: '850px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--color-paper-cream-light)',
          border: '2px solid rgba(185, 145, 75, 0.5)',
          boxShadow: 'var(--shadow-warm-xl)',
          padding: 'clamp(1.75rem, 4vw, 3rem)',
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
          aria-label="Close menu modal"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem', borderBottom: '1px solid rgba(185, 145, 75, 0.3)', paddingBottom: '1.5rem' }}>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.4rem', color: 'var(--color-terracotta)', marginBottom: '0.2rem' }}>
            Full Mountain Tasting Menu ✦
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--color-ink-dark)' }}>
            The Wayfarer’s Table
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(76, 48, 37, 0.8)' }}>
            Crafted with high-altitude Arabica, whole leaf spring flushes, and slow-baked breads.
          </p>
        </div>

        {/* Menu Items Table / List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {['coffee', 'tea', 'food'].map((category) => {
            const items = menuItems.filter(i => i.category === category);
            const categoryTitles = {
              coffee: '☕ Hill Coffees & Slow Brews',
              tea: '🍃 Mountain Teas & Spiced Chais',
              food: '🍞 Hearth Breads & Traveler’s Bakes'
            };

            return (
              <div key={category}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-terracotta)', borderBottom: '1.5px solid var(--color-warm-sand)', paddingBottom: '0.4rem', marginBottom: '1.25rem' }}>
                  {categoryTitles[category]}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '1.5rem',
                        paddingBottom: '1.25rem',
                        borderBottom: '1px dashed rgba(185, 145, 75, 0.25)'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-ink-dark)' }}>
                            {item.name}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-terracotta)', fontWeight: 600 }}>
                            ✦ {item.tag}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.88rem', lineHeight: 1.5, color: 'rgba(76, 48, 37, 0.85)', marginBottom: '0.4rem' }}>
                          {item.description}
                        </p>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-coffee-brown)', fontStyle: 'italic' }}>
                          Notes: {item.notes.join(' • ')} ({item.brewTime})
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-ink-dark)' }}>
                          ₹{item.price}
                        </div>
                        <button
                          onClick={() => onAddItemToTray(item)}
                          className="btn btn-secondary"
                          style={{
                            padding: '0.35rem 0.85rem',
                            fontSize: '0.78rem'
                          }}
                        >
                          <Plus size={13} />
                          <span>Add to Tray</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Close Bottom Button */}
        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '0.75rem 2rem', fontSize: '0.95rem' }}
          >
            Done Browsing
          </button>
        </div>

      </div>
    </div>
  );
}
