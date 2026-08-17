import React, { useState } from 'react';
import { X, Calendar, Clock, Users, MapPin, Sparkles, Check, Luggage, Printer, Coffee } from 'lucide-react';
import StampBadge from './StampBadge';
import confetti from 'canvas-confetti';

export default function ReservationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1); // 1: form, 2: confirmed boarding ticket
  const [nook, setNook] = useState('window');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState('1');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingId, setBookingId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const id = `MC-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingId(id);
    setStep(2);

    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D7BD83', '#A45E42', '#78856C', '#6B402D']
    });
  };

  const nooks = [
    { id: 'window', title: 'Window Table', desc: 'Valley mist views & soft afternoon light', icon: '🪟' },
    { id: 'verandah', title: 'Verandah Deck', desc: 'Under prayer flags with mountain breeze', icon: '🍃' },
    { id: 'fireside', title: 'Hearth Fireside', desc: 'Warm pine embers & soft leather armchair', icon: '🔥' },
    { id: 'library', title: 'Bookshelf Nook', desc: 'Surrounded by shared traveler paperbacks', icon: '📚' }
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(50, 31, 23, 0.65)',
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
          maxWidth: '560px',
          background: 'var(--color-paper-cream-light)',
          border: '2px solid rgba(185, 145, 75, 0.5)',
          boxShadow: 'var(--shadow-warm-xl)',
          padding: 'clamp(1.75rem, 4vw, 2.5rem)',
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
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(76, 48, 37, 0.1)',
            color: 'var(--color-ink-brown)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none'
          }}
          aria-label="Close reservation modal"
        >
          <X size={18} />
        </button>

        {step === 1 ? (
          <div>
            {/* Modal Header */}
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.4rem', color: 'var(--color-terracotta)', marginBottom: '0.2rem' }}>
                Table for a Wanderer ✦
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', color: 'var(--color-ink-dark)' }}>
                Reserve Your Mountain Seat
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(76, 48, 37, 0.8)' }}>
                No reservation fee required. We simply hold your cup and chair.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Select Seating Nook */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.5rem' }}>
                  Choose Your Nook
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  {nooks.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setNook(item.id)}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: nook === item.id ? '1.5px solid var(--color-terracotta)' : '1px solid var(--color-warm-sand)',
                        background: nook === item.id ? 'rgba(255, 248, 235, 0.95)' : 'rgba(243, 230, 196, 0.4)',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-ink-dark)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <span>{item.icon}</span>
                        <span>{item.title}</span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(76, 48, 37, 0.75)', marginTop: '0.2rem' }}>
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Time & Guests */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }} className="res-grid-3">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-sans)'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                    Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-sans)'
                    }}
                  >
                    <option value="09:00">09:00 AM (Morning Brew)</option>
                    <option value="11:30">11:30 AM (Brunch)</option>
                    <option value="15:00">03:00 PM (Afternoon Tea)</option>
                    <option value="17:00">05:00 PM (Sunset Chai)</option>
                    <option value="19:30">07:30 PM (Dinner & Books)</option>
                    <option value="21:00">09:00 PM (Late Stargazing)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-sans)'
                    }}
                  >
                    <option value="1">1 (Solo Traveler)</option>
                    <option value="2">2 (Pair of Wayfarers)</option>
                    <option value="3">3 (Travelers)</option>
                    <option value="4">4+ (Circle of Wanderers)</option>
                  </select>
                </div>
              </div>

              {/* Name & Contact */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }} className="res-grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                    Traveler’s Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-sans)'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                    Contact Email or Phone
                  </label>
                  <input
                    type="text"
                    placeholder="email@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-warm-sand)',
                      background: '#FFF',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-sans)'
                    }}
                  />
                </div>
              </div>

              {/* Special Note */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                  Reading or Dietary Preference (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quiet corner for writing, oat milk for filter coffee"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-warm-sand)',
                    background: '#FFF',
                    fontSize: '0.85rem',
                    fontFamily: 'var(--font-sans)'
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '1rem'
                }}
              >
                <Luggage size={16} />
                <span>Confirm Reservation & Generate Pass</span>
              </button>
            </form>
          </div>
        ) : (
          /* STEP 2: CONFIRMATION TICKET / BOARDING PASS */
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', padding: '0.5rem', borderRadius: '50%', background: 'rgba(120, 133, 108, 0.2)', color: 'var(--color-deep-forest)', marginBottom: '0.75rem' }}>
              <Check size={28} />
            </div>

            <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.4rem', color: 'var(--color-terracotta)', marginBottom: '0.25rem' }}>
              Your Table is Awaiting ✦
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-ink-dark)', marginBottom: '1.5rem' }}>
              Traveler’s Reservation Pass
            </h3>

            {/* Vintage Ticket Stamped Card */}
            <div
              style={{
                background: '#FFF8E8',
                border: '2px dashed var(--color-terracotta)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                textAlign: 'left',
                position: 'relative',
                marginBottom: '1.5rem',
                boxShadow: 'var(--shadow-warm-md)'
              }}
            >
              {/* Ticket Top Stamp */}
              <div style={{ position: 'absolute', top: '15px', right: '15px' }}>
                <StampBadge
                  text="CONFIRMED"
                  subtext="MUSAFIR"
                  date={bookingId}
                  size={68}
                  rotation={-8}
                  color="var(--color-terracotta)"
                />
              </div>

              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: 'var(--color-coffee-brown)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                SANCTUARY BOARDING PASS
              </div>

              <div style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--color-ink-dark)', marginBottom: '1rem' }}>
                {name}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem', color: 'rgba(76, 48, 37, 0.85)' }}>
                <div>
                  <strong>Seating Nook:</strong> {nooks.find(n => n.id === nook)?.title}
                </div>
                <div>
                  <strong>Date:</strong> {date}
                </div>
                <div>
                  <strong>Time:</strong> {time}
                </div>
                <div>
                  <strong>Party Size:</strong> {guests} {guests === '1' ? 'Wanderer' : 'Wanderers'}
                </div>
              </div>

              <div style={{ marginTop: '1rem', borderTop: '1px dashed rgba(185, 145, 75, 0.4)', paddingTop: '0.75rem', fontSize: '0.8rem', color: 'var(--color-terracotta)', fontStyle: 'italic' }}>
                “Present this pass or simply give your name when the copper bell rings.”
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button
                onClick={() => window.print()}
                className="btn btn-secondary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
              >
                <Printer size={14} />
                <span>Print Ticket</span>
              </button>

              <button
                onClick={onClose}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.5rem', fontSize: '0.85rem' }}
              >
                <span>Back to Journey</span>
              </button>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @media (max-width: 540px) {
          .res-grid-3, .res-grid-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
