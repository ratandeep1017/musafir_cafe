import React, { useState } from 'react';
import { Coffee, Feather, Utensils, Compass, Plus, Check, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { menuCategories, menuItems } from '../../data/menuData';

export default function MenuSection({ onAddItemToTray, onOpenFullMenu, trayCount }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [addedItemIds, setAddedItemIds] = useState({});

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const handleAdd = (item) => {
    onAddItemToTray(item);
    setAddedItemIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section
      id="menu"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: `
          linear-gradient(180deg, #EFE1BC 0%, var(--color-paper-cream) 35%, #FAF1D8 100%)
        `
      }}
    >
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>Handcrafted Sustenance</span>
          </div>
          <h2 className="section-title">
            “Fuel for the road.”
          </h2>
          <p className="section-subtitle">
            Slow-dripped hill coffees, coal-simmered chais, and wholesome bakes for long journeys.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '3.5rem'
          }}
        >
          {menuCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="btn"
                style={{
                  padding: '0.65rem 1.6rem',
                  fontSize: '0.92rem',
                  background: isActive ? 'var(--color-ink-brown)' : 'rgba(243, 230, 196, 0.9)',
                  color: isActive ? 'var(--color-paper-cream)' : 'var(--color-ink-brown)',
                  border: isActive ? '1.5px solid var(--color-terracotta)' : '1px solid var(--color-warm-sand)',
                  boxShadow: isActive ? '0 4px 14px rgba(76, 48, 37, 0.25)' : 'var(--shadow-warm-sm)'
                }}
              >
                {cat.id === 'coffee' && <Coffee size={15} />}
                {cat.id === 'tea' && <Feather size={15} />}
                {cat.id === 'food' && <Utensils size={15} />}
                {cat.id === 'all' && <Compass size={15} />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem',
            marginBottom: '3.5rem'
          }}
        >
          {filteredItems.map((item) => {
            const isJustAdded = addedItemIds[item.id];
            return (
              <div
                key={item.id}
                className="parchment-card"
                style={{
                  padding: '1.85rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'rgba(255, 252, 245, 0.95)',
                  border: '1.5px solid rgba(185, 145, 75, 0.35)',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Top Bar with Tag and Price */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        background: item.tagColor === 'terracotta'
                          ? 'rgba(164, 94, 66, 0.15)'
                          : item.tagColor === 'gold'
                          ? 'rgba(185, 145, 75, 0.18)'
                          : item.tagColor === 'sage'
                          ? 'rgba(120, 133, 108, 0.2)'
                          : 'rgba(107, 64, 45, 0.15)',
                        color: item.tagColor === 'terracotta'
                          ? 'var(--color-terracotta)'
                          : item.tagColor === 'gold'
                          ? 'var(--color-muted-gold)'
                          : item.tagColor === 'sage'
                          ? 'var(--color-deep-forest)'
                          : 'var(--color-coffee-brown)',
                        border: '1px solid rgba(185, 145, 75, 0.3)'
                      }}
                    >
                      {item.tag}
                    </span>

                    {/* Price in INR */}
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.45rem',
                        fontWeight: 700,
                        color: 'var(--color-ink-dark)'
                      }}
                    >
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Item Name */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.35rem',
                      color: 'var(--color-ink-dark)',
                      marginBottom: '0.5rem',
                      lineHeight: 1.25
                    }}
                  >
                    {item.name}
                  </h3>

                  {/* Literary Description */}
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65, color: 'rgba(76, 48, 37, 0.85)', marginBottom: '1.25rem' }}>
                    {item.description}
                  </p>

                  {/* Tasting Notes Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    {item.notes.map((note) => (
                      <span
                        key={note}
                        style={{
                          fontSize: '0.75rem',
                          background: 'rgba(215, 189, 131, 0.25)',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px',
                          color: 'var(--color-ink-brown)',
                          fontFamily: 'var(--font-sans)'
                        }}
                      >
                        ✦ {note}
                      </span>
                    ))}
                  </div>

                  {/* Poetic quote */}
                  <div
                    style={{
                      fontFamily: 'var(--font-script)',
                      fontSize: '1.1rem',
                      color: 'var(--color-coffee-brown)',
                      marginBottom: '1.5rem',
                      fontStyle: 'italic',
                      lineHeight: 1.3
                    }}
                  >
                    {item.quote}
                  </div>
                </div>

                {/* Bottom Action: Add to Order Tray */}
                <div style={{ borderTop: '1px solid rgba(185, 145, 75, 0.25)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'rgba(76, 48, 37, 0.7)' }}>
                    ⏱ {item.brewTime}
                  </span>

                  <button
                    onClick={() => handleAdd(item)}
                    className="btn btn-secondary"
                    style={{
                      padding: '0.45rem 1.1rem',
                      fontSize: '0.82rem',
                      background: isJustAdded ? 'var(--color-deep-forest)' : 'rgba(243, 230, 196, 0.9)',
                      color: isJustAdded ? '#FFF' : 'var(--color-ink-dark)',
                      borderColor: isJustAdded ? 'var(--color-deep-forest)' : 'var(--color-warm-sand)'
                    }}
                  >
                    {isJustAdded ? (
                      <>
                        <Check size={14} />
                        <span>Added to Tray</span>
                      </>
                    ) : (
                      <>
                        <Plus size={14} />
                        <span>Add to Tray</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Full Menu CTA & Tray Bar */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <button
            onClick={onOpenFullMenu}
            className="btn btn-primary"
            style={{
              padding: '0.95rem 2.5rem',
              fontSize: '1.05rem'
            }}
          >
            <Sparkles size={18} />
            <span>View Full Tasting Menu & Tea Lore</span>
          </button>

          <span style={{ fontSize: '0.85rem', color: 'rgba(76, 48, 37, 0.75)', fontStyle: 'italic' }}>
            All spices freshly ground daily in brass mortar • Pure spring water infusion
          </span>
        </div>

      </div>
    </section>
  );
}
