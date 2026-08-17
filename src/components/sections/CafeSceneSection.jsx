import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Sunset, Compass, Eye, Info, MapPin } from 'lucide-react';
import StampBadge from '../common/StampBadge';

export default function CafeSceneSection() {
  const [timeOfDay, setTimeOfDay] = useState('dusk'); // 'dawn' | 'dusk' | 'midnight'
  const [activeHotspot, setActiveHotspot] = useState(null);

  const hotspots = [
    {
      id: 'signboard',
      x: '38%',
      y: '34%',
      title: 'Hand-Carved Cedar Signboard',
      description: 'Hung above the eaves in 2012, weathered by mountain snow and summer monsoon mists.'
    },
    {
      id: 'verandah',
      x: '48%',
      y: '68%',
      title: 'The Verandah & Tea Table',
      description: 'Where hot kulhads of pause chai meet the mountain air. Best seat for watching sudden cloudbursts.'
    },
    {
      id: 'flags',
      x: '64%',
      y: '38%',
      title: 'Travelers’ Prayer & Bunting Flags',
      description: 'Strung across the ridge by mountaineers and wayfarers passing through on their northern journeys.'
    },
    {
      id: 'lantern',
      x: '44%',
      y: '58%',
      title: 'The Amber Glow Pavilion',
      description: 'A cozy glassed pavilion kept warm with brass oil lamps and woodfire embers.'
    }
  ];

  // Dynamic sky & ambience color schemes based on time of day
  const skyGradients = {
    dawn: 'radial-gradient(ellipse at 50% 30%, #FFEFC2 0%, #F5DEB3 50%, #D8C39A 100%)',
    dusk: 'radial-gradient(ellipse at 50% 30%, #F7D4A8 0%, #E8BD8C 40%, #B88568 85%, #6B402D 100%)',
    midnight: 'radial-gradient(ellipse at 50% 30%, #2A3B37 0%, #1A2824 50%, #0F1A17 100%)'
  };

  const isNight = timeOfDay === 'midnight';

  return (
    <section
      id="cafe-view"
      style={{
        position: 'relative',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
        background: skyGradients[timeOfDay],
        transition: 'background 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        overflow: 'hidden'
      }}
    >
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ color: isNight ? 'var(--color-warm-sand)' : 'var(--color-terracotta)' }}>
            <span>The Illustrated Sanctuary</span>
          </div>
          <h2 className="section-title" style={{ color: isNight ? '#FFF7EB' : 'var(--color-ink-dark)' }}>
            A Glimpse into the Hillside Chalet
          </h2>
          <p className="section-subtitle" style={{ color: isNight ? 'rgba(255, 247, 235, 0.8)' : 'rgba(76, 48, 37, 0.85)' }}>
            Inspired by hand-drawn sketches of mountain shelters, timber verandahs, and prayer flags dancing in the breeze.
          </p>

          {/* Time of Day Lighting Toggle */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginTop: '1.5rem',
              padding: '0.35rem 0.5rem',
              borderRadius: 'var(--radius-full)',
              background: isNight ? 'rgba(255, 255, 255, 0.12)' : 'rgba(243, 230, 196, 0.9)',
              border: isNight ? '1px solid rgba(215, 189, 131, 0.3)' : '1px solid var(--color-warm-sand)',
              boxShadow: 'var(--shadow-warm-sm)'
            }}
          >
            <button
              onClick={() => setTimeOfDay('dawn')}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                background: timeOfDay === 'dawn' ? 'var(--color-ink-brown)' : 'transparent',
                color: timeOfDay === 'dawn' ? '#FFF' : isNight ? '#FFF' : 'var(--color-ink-brown)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Sun size={13} />
              <span>Dawn</span>
            </button>

            <button
              onClick={() => setTimeOfDay('dusk')}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                background: timeOfDay === 'dusk' ? 'var(--color-ink-brown)' : 'transparent',
                color: timeOfDay === 'dusk' ? '#FFF' : isNight ? '#FFF' : 'var(--color-ink-brown)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Sunset size={13} />
              <span>Warm Dusk</span>
            </button>

            <button
              onClick={() => setTimeOfDay('midnight')}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                background: timeOfDay === 'midnight' ? 'var(--color-muted-gold)' : 'transparent',
                color: timeOfDay === 'midnight' ? 'var(--color-ink-dark)' : isNight ? '#FFF' : 'var(--color-ink-brown)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Moon size={13} />
              <span>Midnight</span>
            </button>
          </div>
        </div>

        {/* The Illustrated Scene Display Frame */}
        <div
          className="parchment-card"
          style={{
            position: 'relative',
            width: '100%',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '2px solid rgba(185, 145, 75, 0.45)',
            boxShadow: 'var(--shadow-warm-xl)',
            background: isNight ? '#1D2A26' : '#F7EBD0'
          }}
        >
          {/* Top Story Card Overlay: "A little café at the edge of everywhere." */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              zIndex: 30,
              maxWidth: '340px',
              padding: '1rem 1.4rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 252, 245, 0.92)',
              border: '1.5px solid var(--color-warm-sand)',
              backdropFilter: 'blur(8px)',
              boxShadow: 'var(--shadow-warm-md)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-terracotta)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
              <MapPin size={12} />
              <span>Hillside Chalet Elevation</span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                fontStyle: 'italic',
                color: 'var(--color-ink-dark)',
                lineHeight: 1.35
              }}
            >
              “A little café at the edge of everywhere.”
            </div>
          </div>

          {/* SVG Illustrated Storybook Art Canvas */}
          <svg
            viewBox="0 0 1000 560"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              filter: isNight ? 'brightness(0.9) contrast(1.05)' : 'none',
              transition: 'filter 0.5s ease'
            }}
          >
            <defs>
              {/* Paper texture pattern simulation inside SVG */}
              <linearGradient id="hillGradientFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isNight ? '#20332D' : '#78856C'} stopOpacity={isNight ? '0.7' : '0.4'} />
                <stop offset="100%" stopColor={isNight ? '#162420' : '#4C5845'} stopOpacity={isNight ? '0.9' : '0.6'} />
              </linearGradient>

              <linearGradient id="hillGradientNear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isNight ? '#1B2C26' : '#5E6B54'} stopOpacity="0.8" />
                <stop offset="100%" stopColor={isNight ? '#0E1714' : '#263B32'} stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="woodCabinGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={isNight ? '#3A271E' : '#6B402D'} />
                <stop offset="100%" stopColor={isNight ? '#22150F' : '#4C3025'} />
              </linearGradient>

              <filter id="lanternGlowFilter" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Sky Background */}
            <rect width="1000" height="560" fill="transparent" />

            {/* Distant Misty Mountain Ridge */}
            <path
              d="M0,260 Q220,160 480,240 T1000,180 L1000,560 L0,560 Z"
              fill="url(#hillGradientFar)"
            />

            {/* Near Ridge with slope */}
            <path
              d="M0,380 Q320,310 650,420 T1000,340 L1000,560 L0,560 Z"
              fill="url(#hillGradientNear)"
            />

            {/* Hand-Drawn Background Pine & Oak Trees */}
            <g opacity="0.85">
              {/* Left oak tree cluster */}
              <circle cx="280" cy="220" r="70" fill={isNight ? '#1E302A' : '#78856C'} fillOpacity="0.7" stroke="#4C3025" strokeWidth="1.5" strokeDasharray="3,2" />
              <circle cx="340" cy="210" r="55" fill={isNight ? '#1E302A' : '#6A785E'} fillOpacity="0.7" stroke="#4C3025" strokeWidth="1.5" />
              <circle cx="310" cy="180" r="60" fill={isNight ? '#182722' : '#8A997E'} fillOpacity="0.65" stroke="#4C3025" strokeWidth="1.5" />

              {/* Right tall tree framing sketch */}
              <circle cx="780" cy="170" r="85" fill={isNight ? '#1B2C26' : '#78856C'} fillOpacity="0.75" stroke="#4C3025" strokeWidth="1.5" strokeDasharray="4,2" />
              <circle cx="830" cy="190" r="75" fill={isNight ? '#182722' : '#606F54'} fillOpacity="0.8" stroke="#4C3025" strokeWidth="1.5" />
              {/* Trunk */}
              <path d="M780,220 Q785,340 800,450" stroke="#4C3025" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M790,300 Q830,280 840,240" stroke="#4C3025" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>

            {/* Prayer / Bunting Triangle Flags Strung from Roof to Trees */}
            <g>
              <path
                d="M480,180 Q620,220 780,240"
                stroke="#4C3025"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Colorful flags along string */}
              {[
                { x: 500, y: 185, c: '#D7BD83' },
                { x: 530, y: 194, c: '#A45E42' },
                { x: 560, y: 203, c: '#78856C' },
                { x: 590, y: 211, c: '#B9914B' },
                { x: 620, y: 218, c: '#A45E42' },
                { x: 650, y: 224, c: '#6B402D' },
                { x: 680, y: 229, c: '#D7BD83' },
                { x: 710, y: 233, c: '#78856C' },
                { x: 740, y: 237, c: '#A45E42' }
              ].map((flag, idx) => (
                <polygon
                  key={idx}
                  points={`${flag.x},${flag.y} ${flag.x + 18},${flag.y + 5} ${flag.x + 9},${flag.y + 24}`}
                  fill={flag.c}
                  stroke="#4C3025"
                  strokeWidth="1"
                  className="anim-sway"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />
              ))}
            </g>

            {/* Main Hillside Café Building Structure (Inspired by sketch) */}
            <g>
              {/* Main Roof Pitch */}
              <polygon
                points="240,240 460,140 540,170 320,270"
                fill="url(#woodCabinGrad)"
                stroke="#4C3025"
                strokeWidth="2"
              />
              {/* Secondary Right Roof Pitch */}
              <polygon
                points="460,140 760,220 740,240 460,170"
                fill={isNight ? '#2A1B14' : '#5C3524'}
                stroke="#4C3025"
                strokeWidth="2"
              />

              {/* Main Chalet Walls */}
              <polygon
                points="250,265 370,230 370,410 250,440"
                fill="url(#woodCabinGrad)"
                stroke="#4C3025"
                strokeWidth="2"
              />
              <polygon
                points="370,230 720,240 720,400 370,410"
                fill={isNight ? '#352119' : '#643C2A'}
                stroke="#4C3025"
                strokeWidth="2"
              />

              {/* Wooden Support Stilts & Posts */}
              <line x1="600" y1="360" x2="600" y2="470" stroke="#4C3025" strokeWidth="6" />
              <line x1="680" y1="350" x2="680" y2="460" stroke="#4C3025" strokeWidth="6" />
              <line x1="720" y1="340" x2="720" y2="450" stroke="#4C3025" strokeWidth="5" />

              {/* Diagonal Wooden Staircase ascending to Verandah */}
              <line x1="600" y1="470" x2="660" y2="360" stroke="#4C3025" strokeWidth="4" />
              <line x1="610" y1="475" x2="670" y2="365" stroke="#4C3025" strokeWidth="4" />
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <line
                  key={s}
                  x1={600 + s * 10}
                  y1={470 - s * 18}
                  x2={615 + s * 10}
                  y2={475 - s * 18}
                  stroke="#4C3025"
                  strokeWidth="3"
                />
              ))}

              {/* Verandah Pavilion & Front Canopy */}
              <polygon
                points="380,310 500,280 620,320 500,345"
                fill={isNight ? '#2A1B14' : '#78856C'}
                stroke="#4C3025"
                strokeWidth="2"
              />
              <polygon
                points="400,340 600,340 590,440 410,440"
                fill={isNight ? '#1E140F' : '#F5E6C8'}
                stroke="#4C3025"
                strokeWidth="2"
              />

              {/* Warm Lit Windows */}
              <rect
                x="430"
                y="355"
                width="130"
                height="65"
                rx="4"
                fill={isNight ? '#FFE599' : '#FFF3D4'}
                stroke="#4C3025"
                strokeWidth="2"
                filter={isNight ? 'url(#lanternGlowFilter)' : 'none'}
              />
              <line x1="495" y1="355" x2="495" y2="420" stroke="#4C3025" strokeWidth="2" />
              <line x1="430" y1="388" x2="560" y2="388" stroke="#4C3025" strokeWidth="2" />

              {/* Hand-Carved Signboard: "MUSAFIR CAFÉ" */}
              <g transform="translate(390, 175) rotate(-2)">
                <rect
                  x="0"
                  y="0"
                  width="170"
                  height="34"
                  rx="4"
                  fill="#EFE1BC"
                  stroke="#4C3025"
                  strokeWidth="2"
                  filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
                />
                <text
                  x="85"
                  y="23"
                  textAnchor="middle"
                  fontFamily="'Playfair Display', serif"
                  fontWeight="700"
                  fontSize="14"
                  letterSpacing="2"
                  fill="#4C3025"
                >
                  MUSAFIR CAFÉ
                </text>
              </g>

              {/* Chimney with Animated Steam */}
              <rect x="290" y="170" width="22" height="45" fill="#4C3025" stroke="#321F17" strokeWidth="2" />
              {/* Rising Steam Plumes */}
              <g className="anim-steam">
                <circle cx="301" cy="155" r="7" fill="rgba(255,255,255,0.7)" />
                <circle cx="305" cy="140" r="10" fill="rgba(255,255,255,0.5)" />
                <circle cx="298" cy="120" r="13" fill="rgba(255,255,255,0.3)" />
              </g>

              {/* Warm Hanging Lanterns */}
              <g className="anim-lantern">
                <line x1="440" y1="330" x2="440" y2="350" stroke="#4C3025" strokeWidth="1.5" />
                <circle cx="440" cy="355" r="6" fill="#FFA500" filter="url(#lanternGlowFilter)" />
                <line x1="550" y1="330" x2="550" y2="350" stroke="#4C3025" strokeWidth="1.5" />
                <circle cx="550" cy="355" r="6" fill="#FFA500" filter="url(#lanternGlowFilter)" />
              </g>

              {/* Outdoor Patio Seating & Table with Steaming Tea */}
              <ellipse cx="500" cy="495" rx="35" ry="12" fill="#D7BD83" stroke="#4C3025" strokeWidth="2" />
              <line x1="500" y1="495" x2="500" y2="525" stroke="#4C3025" strokeWidth="4" />
              <ellipse cx="500" cy="525" rx="15" ry="5" fill="#B9914B" stroke="#4C3025" strokeWidth="1.5" />
              {/* Steaming Kulhad / Cup */}
              <rect x="495" y="485" width="10" height="12" rx="2" fill="#A45E42" stroke="#4C3025" strokeWidth="1" />
              <path d="M499,482 Q502,476 498,470" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" fill="none" className="anim-steam" />
            </g>

            {/* Foreground Curving Hill Road & Grass Blades */}
            <path
              d="M0,480 Q250,420 520,530 T1000,470 L1000,560 L0,560 Z"
              fill={isNight ? '#121F1B' : '#78856C'}
              fillOpacity="0.9"
              stroke="#4C3025"
              strokeWidth="2"
            />

            {/* Floating Golden Fireflies in Night/Dusk mode */}
            {(isNight || timeOfDay === 'dusk') && (
              <g>
                {[
                  { cx: 180, cy: 350, r: 3 },
                  { cx: 340, cy: 450, r: 2.5 },
                  { cx: 620, cy: 420, r: 3.5 },
                  { cx: 720, cy: 310, r: 2 },
                  { cx: 850, cy: 390, r: 3 },
                  { cx: 480, cy: 260, r: 2.5 }
                ].map((fly, i) => (
                  <circle
                    key={i}
                    cx={fly.cx}
                    cy={fly.cy}
                    r={fly.r}
                    fill="#FFDF78"
                    filter="url(#lanternGlowFilter)"
                    className="anim-twinkle"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                ))}
              </g>
            )}
          </svg>

          {/* Interactive Hotspot Buttons Overlay */}
          {hotspots.map((spot) => (
            <div
              key={spot.id}
              style={{
                position: 'absolute',
                top: spot.y,
                left: spot.x,
                transform: 'translate(-50%, -50%)',
                zIndex: 40
              }}
            >
              <button
                onClick={() => setActiveHotspot(activeHotspot?.id === spot.id ? null : spot)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--color-terracotta)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 12px rgba(164, 94, 66, 0.8), 0 0 0 3px rgba(243, 230, 196, 0.6)',
                  border: '1.5px solid #FFF',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease'
                }}
                className="anim-float"
                title={spot.title}
                aria-label={spot.title}
              >
                <Sparkles size={14} />
              </button>

              {/* Hotspot Info Popup */}
              {activeHotspot?.id === spot.id && (
                <div
                  className="parchment-card"
                  style={{
                    position: 'absolute',
                    bottom: 'calc(100% + 12px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '240px',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 252, 245, 0.98)',
                    zIndex: 50,
                    boxShadow: 'var(--shadow-warm-xl)',
                    border: '1.5px solid var(--color-terracotta)'
                  }}
                >
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-ink-dark)', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>
                    {spot.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', lineHeight: 1.5, color: 'rgba(76, 48, 37, 0.85)' }}>
                    {spot.description}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspot(null);
                    }}
                    style={{
                      marginTop: '0.5rem',
                      fontSize: '0.72rem',
                      color: 'var(--color-terracotta)',
                      textDecoration: 'underline',
                      display: 'block'
                    }}
                  >
                    Close tip
                  </button>
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
