import React, { useState } from 'react';
import { Sparkles, Heart, Compass, PenTool, Send, MapPin, Calendar, BookOpen, Quote } from 'lucide-react';
import { memoryCards, initialGuestbookNotes } from '../../data/storyData';
import StampBadge from '../common/StampBadge';
import confetti from 'canvas-confetti';

export default function MemoryGallerySection() {
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [guestNotes, setGuestNotes] = useState(initialGuestbookNotes);
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  const toggleFlip = (id) => {
    setFlippedCardId(flippedCardId === id ? null : id);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !newAuthor.trim()) return;

    const newNote = {
      id: `note-${Date.now()}`,
      author: newAuthor.trim(),
      location: newLocation.trim() || 'A passing wanderer',
      date: 'Just now',
      message: newMessage.trim()
    };

    setGuestNotes([newNote, ...guestNotes]);
    setNewAuthor('');
    setNewLocation('');
    setNewMessage('');
    setIsAddingNote(false);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D7BD83', '#A45E42', '#78856C', '#6B402D']
    });
  };

  return (
    <section
      id="memories"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: `
          linear-gradient(180deg, #FAF1D8 0%, var(--color-paper-cream) 40%, #EFE1BC 100%)
        `
      }}
    >
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>The Postcard Archives</span>
          </div>
          <h2 className="section-title">
            Memories Left in Wooden Drawers
          </h2>
          <p className="section-subtitle">
            Click any postcard to turn it over and read what fellow travelers wrote by the window.
          </p>
        </div>

        {/* 4 Interactive Postcards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2.5rem',
            marginBottom: '4.5rem'
          }}
        >
          {memoryCards.map((card) => {
            const isFlipped = flippedCardId === card.id;
            return (
              <div
                key={card.id}
                onClick={() => toggleFlip(card.id)}
                style={{
                  perspective: '1000px',
                  cursor: 'pointer',
                  minHeight: '380px'
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'none'
                  }}
                >
                  {/* FRONT OF POSTCARD */}
                  <div
                    className="parchment-card"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                      padding: '1.75rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      background: 'rgba(255, 252, 245, 0.96)',
                      border: '1.5px solid rgba(185, 145, 75, 0.35)',
                      boxShadow: 'var(--shadow-warm-md)'
                    }}
                  >
                    <div>
                      {/* Top Stamp Header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-coffee-brown)' }}>
                            {card.coordinates}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'rgba(76, 48, 37, 0.65)' }}>
                            {card.date}
                          </div>
                        </div>

                        <StampBadge
                          text="MUSAFIR"
                          subtext="POSTCARD"
                          date="AIR MAIL"
                          size={62}
                          rotation={8}
                          color={card.stampColor}
                        />
                      </div>

                      {/* Postcard Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.45rem',
                          color: 'var(--color-ink-dark)',
                          marginBottom: '0.75rem',
                          lineHeight: 1.25
                        }}
                      >
                        “{card.title}”
                      </h3>

                      {/* Author / Memoir note */}
                      <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.15rem', color: 'var(--color-terracotta)', marginBottom: '1.25rem' }}>
                        By {card.author}
                      </div>

                      <p style={{ fontSize: '0.92rem', lineHeight: 1.65, color: 'rgba(76, 48, 37, 0.85)', fontStyle: 'italic' }}>
                        {card.preview}
                      </p>
                    </div>

                    {/* Bottom Prompt */}
                    <div style={{ borderTop: '1px dashed rgba(185, 145, 75, 0.4)', paddingTop: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-terracotta)', fontWeight: 600 }}>
                        Click to flip & read letter →
                      </span>
                      <Sparkles size={14} style={{ color: 'var(--color-muted-gold)' }} />
                    </div>
                  </div>

                  {/* BACK OF POSTCARD */}
                  <div
                    className="parchment-card"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      padding: '1.75rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      background: '#FFF9ED',
                      border: '2px solid var(--color-terracotta)',
                      boxShadow: 'var(--shadow-warm-lg)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid rgba(185, 145, 75, 0.25)', paddingBottom: '0.5rem' }}>
                        <span style={{ fontFamily: 'var(--font-script)', fontSize: '1.2rem', color: 'var(--color-terracotta)' }}>
                          Original Traveler’s Log
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'rgba(76, 48, 37, 0.6)' }}>
                          {card.date}
                        </span>
                      </div>

                      <p
                        style={{
                          fontFamily: 'var(--font-handwriting)',
                          fontSize: '1.2rem',
                          lineHeight: 1.5,
                          color: 'var(--color-ink-dark)',
                          marginBottom: '1rem'
                        }}
                      >
                        {card.fullText}
                      </p>
                    </div>

                    <div style={{ textAlign: 'center', borderTop: '1px dashed rgba(185, 145, 75, 0.4)', paddingTop: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-coffee-brown)' }}>
                        Click anywhere to flip back ↩
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Guestbook Pinboard Section */}
        <div
          className="parchment-card"
          style={{
            padding: 'clamp(1.75rem, 3.5vw, 3rem)',
            background: 'rgba(255, 252, 245, 0.95)',
            border: '2px solid rgba(185, 145, 75, 0.4)',
            boxShadow: 'var(--shadow-warm-lg)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-terracotta)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                <PenTool size={14} />
                <span>The Travelers’ Pinboard</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-ink-dark)' }}>
                Leave a Note for the Next Wayfarer
              </h3>
            </div>

            <button
              onClick={() => setIsAddingNote(!isAddingNote)}
              className="btn btn-primary"
              style={{
                padding: '0.65rem 1.45rem',
                fontSize: '0.9rem'
              }}
            >
              <PenTool size={15} />
              <span>{isAddingNote ? 'Close Form' : 'Pin Your Note'}</span>
            </button>
          </div>

          {/* New Note Form */}
          {isAddingNote && (
            <form onSubmit={handleAddNote} style={{ marginBottom: '2.5rem', padding: '1.5rem', background: 'rgba(243, 230, 196, 0.45)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-warm-sand)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }} className="form-grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.3rem' }}>
                    Your Name or Pen Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., A mountain cyclist"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.3rem' }}>
                    Where are you traveling from?
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Old Delhi or Srinagar"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.3rem' }}>
                  Your Message or Memory *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share a quiet thought, a book recommendation, or a blessing for whoever reads this next..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-warm-sand)',
                    background: '#FFF',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                style={{
                  padding: '0.65rem 1.6rem',
                  fontSize: '0.9rem'
                }}
              >
                <Send size={14} />
                <span>Affix Note to Pinboard</span>
              </button>
            </form>
          )}

          {/* Pinned Notes Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {guestNotes.map((note) => (
              <div
                key={note.id}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-sm)',
                  background: '#FFFDF9',
                  border: '1px solid rgba(185, 145, 75, 0.3)',
                  boxShadow: '0 2px 8px rgba(76, 48, 37, 0.06)',
                  position: 'relative'
                }}
              >
                {/* Brass pin visual */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: 'var(--color-muted-gold)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    border: '1px solid #FFF'
                  }}
                />

                <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.2rem', lineHeight: 1.45, color: 'var(--color-ink-dark)', marginBottom: '0.85rem' }}>
                  “{note.message}”
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'rgba(76, 48, 37, 0.7)', borderTop: '1px dashed rgba(185, 145, 75, 0.25)', paddingTop: '0.45rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-terracotta)' }}>
                    — {note.author}
                  </span>
                  <span>{note.location}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 650px) {
          .form-grid-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
