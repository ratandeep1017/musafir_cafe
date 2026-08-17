import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, CloudRain, Flame, Music } from 'lucide-react';
import { ambientSound } from '../../utils/audioSynth';

export default function AmbientAudioControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('rain');
  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState(0.25);

  const togglePlay = () => {
    const playing = ambientSound.toggle();
    setIsPlaying(playing);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    if (isPlaying) {
      ambientSound.start(newMode);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    ambientSound.setVolume(val);
  };

  return (
    <div className="ambient-audio-widget" style={{ position: 'relative', zIndex: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <button
          onClick={togglePlay}
          className="audio-toggle-btn"
          title={isPlaying ? "Mute ambient café sounds" : "Play ambient café sounds"}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            background: isPlaying ? 'var(--color-ink-brown)' : 'rgba(243, 230, 196, 0.85)',
            color: isPlaying ? 'var(--color-paper-cream)' : 'var(--color-ink-brown)',
            border: '1px solid var(--color-warm-sand)',
            fontSize: '0.85rem',
            boxShadow: 'var(--shadow-warm-sm)',
            transition: 'all var(--transition-fast)'
          }}
          aria-label={isPlaying ? "Mute ambient audio" : "Turn on ambient audio"}
        >
          {isPlaying ? (
            <>
              <Volume2 size={16} className="anim-pulse" />
              <span className="audio-label" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>
                Ambience: {mode === 'rain' ? 'Rain' : 'Hearth'}
              </span>
              <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#6EE7B7' }} />
            </>
          ) : (
            <>
              <VolumeX size={16} />
              <span className="audio-label" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>Soundtrack</span>
            </>
          )}
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="audio-gear-btn"
          style={{
            padding: '0.45rem',
            borderRadius: '50%',
            background: 'rgba(243, 230, 196, 0.75)',
            border: '1px solid var(--color-warm-sand)',
            color: 'var(--color-ink-brown)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Audio settings"
          aria-label="Sound settings"
        >
          <Music size={14} />
        </button>
      </div>

      {/* Settings Flyout */}
      {isOpen && (
        <div
          className="parchment-card"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: '220px',
            padding: '1rem',
            zIndex: 110,
            borderRadius: 'var(--radius-md)'
          }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-ink-dark)', marginBottom: '0.5rem' }}>
            Café Atmospheres
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.85rem' }}>
            <button
              onClick={() => changeMode('rain')}
              style={{
                flex: 1,
                padding: '0.4rem',
                borderRadius: 'var(--radius-sm)',
                background: mode === 'rain' ? 'var(--color-ink-brown)' : 'rgba(215, 189, 131, 0.25)',
                color: mode === 'rain' ? '#FFF' : 'var(--color-ink-brown)',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.3rem'
              }}
            >
              <CloudRain size={13} />
              Hill Rain
            </button>

            <button
              onClick={() => changeMode('fireside')}
              style={{
                flex: 1,
                padding: '0.4rem',
                borderRadius: 'var(--radius-sm)',
                background: mode === 'fireside' ? 'var(--color-ink-brown)' : 'rgba(215, 189, 131, 0.25)',
                color: mode === 'fireside' ? '#FFF' : 'var(--color-ink-brown)',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.3rem'
              }}
            >
              <Flame size={13} />
              Fireside
            </button>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'rgba(76, 48, 37, 0.75)', marginBottom: '0.3rem' }}>
            Volume
          </div>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            style={{ width: '100%', accentColor: 'var(--color-terracotta)' }}
            aria-label="Atmosphere Volume"
          />
        </div>
      )}
    </div>
  );
}
