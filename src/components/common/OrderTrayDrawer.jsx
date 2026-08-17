import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Coffee, Sparkles, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import StampBadge from './StampBadge';

export default function OrderTrayDrawer({ isOpen, onClose, trayItems, onUpdateQuantity, onClearTray }) {
  const [orderSent, setOrderSent] = useState(false);
  const [tableNumber, setTableNumber] = useState('Table 4 (Window Seat)');

  if (!isOpen) return null;

  const totalAmount = trayItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    setOrderSent(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#D7BD83', '#A45E42', '#78856C', '#6B402D']
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        backgroundColor: 'rgba(50, 31, 23, 0.5)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        className="parchment-card"
        style={{
          width: '100%',
          maxWidth: '420px',
          height: '100%',
          background: 'var(--color-paper-cream-light)',
          borderLeft: '2px solid rgba(185, 145, 75, 0.4)',
          boxShadow: 'var(--shadow-warm-xl)',
          padding: '2rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(185, 145, 75, 0.3)', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Coffee size={22} style={{ color: 'var(--color-terracotta)' }} />
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-ink-dark)', lineHeight: 1 }}>
                  Traveler’s Tray
                </h3>
                <span style={{ fontSize: '0.78rem', color: 'rgba(76, 48, 37, 0.7)' }}>
                  {trayItems.length} {trayItems.length === 1 ? 'offering' : 'offerings'} selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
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
              aria-label="Close tray drawer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          {orderSent ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ display: 'inline-flex', padding: '0.6rem', borderRadius: '50%', background: 'rgba(120, 133, 108, 0.2)', color: 'var(--color-deep-forest)', marginBottom: '1rem' }}>
                <Check size={32} />
              </div>
              <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.5rem', color: 'var(--color-terracotta)', marginBottom: '0.35rem' }}>
                Dispatched to Hearth ✦
              </div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-ink-dark)', marginBottom: '1rem' }}>
                Your Brew is Simmering
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'rgba(76, 48, 37, 0.85)', lineHeight: 1.6, marginBottom: '2rem' }}>
                The barista has received your tray for <strong>{tableNumber}</strong>. Savor the scent of mountain pine while your cup is being prepared.
              </p>

              <button
                onClick={() => {
                  setOrderSent(false);
                  onClearTray();
                  onClose();
                }}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem' }}
              >
                Done
              </button>
            </div>
          ) : trayItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'rgba(76, 48, 37, 0.7)' }}>
              <Coffee size={40} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--color-ink-dark)', marginBottom: '0.5rem' }}>
                Your Tray is Empty
              </div>
              <p style={{ fontSize: '0.85rem' }}>
                Explore the menu to add slow-dripped coffees, chais, and mountain bakes to your journey.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '55vh', overflowY: 'auto', paddingRight: '0.4rem' }}>
              {trayItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '0.85rem 1rem',
                    background: 'rgba(255, 255, 255, 0.7)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(185, 145, 75, 0.3)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ flex: 1, paddingRight: '0.5rem' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--color-ink-dark)' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--color-terracotta)', fontWeight: 600 }}>
                      ₹{item.price * item.quantity} (₹{item.price} each)
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: 'rgba(76, 48, 37, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-ink-brown)',
                        border: 'none'
                      }}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={12} />
                    </button>

                    <span style={{ fontSize: '0.9rem', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: 'var(--color-ink-brown)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFF',
                        border: 'none'
                      }}
                      aria-label="Increase quantity"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Subtotal & Place Order Action */}
        {!orderSent && trayItems.length > 0 && (
          <div style={{ borderTop: '1px solid rgba(185, 145, 75, 0.3)', paddingTop: '1.25rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.25rem' }}>
                Your Seating / Table Location
              </label>
              <select
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-warm-sand)',
                  background: '#FFF',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                <option value="Table 4 (Window Seat)">Table 4 (Window Seat)</option>
                <option value="Verandah Deck (Under Flags)">Verandah Deck (Under Flags)</option>
                <option value="Fireside Hearth Armchair">Fireside Hearth Armchair</option>
                <option value="Library Bookshelf Table">Library Bookshelf Table</option>
                <option value="Takeaway Flask for Trail">Takeaway Flask for Trail</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--color-ink-dark)' }}>
                Total Offering:
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-ink-dark)' }}>
                ₹{totalAmount}
              </span>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.85rem',
                fontSize: '0.98rem'
              }}
            >
              <Send size={15} />
              <span>Send Order to Hearth Barista</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
