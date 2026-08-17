import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ShoppingBag, Coffee, Sparkles } from 'lucide-react';

// Styles
import './styles/main.css';

// Components
import LoadingScreen from './components/layout/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import GrainOverlay from './components/common/GrainOverlay';

// Sections
import HeroSection from './components/sections/HeroSection';
import StorySection from './components/sections/StorySection';
import JourneyMapSection from './components/sections/JourneyMapSection';
import MenuSection from './components/sections/MenuSection';
import CafeSceneSection from './components/sections/CafeSceneSection';
import MemoryGallerySection from './components/sections/MemoryGallerySection';
import VisitSection from './components/sections/VisitSection';

// Modals & Drawers
import ReservationModal from './components/common/ReservationModal';
import FullStoryModal from './components/common/FullStoryModal';
import FullMenuModal from './components/common/FullMenuModal';
import OrderTrayDrawer from './components/common/OrderTrayDrawer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [isTrayDrawerOpen, setIsTrayDrawerOpen] = useState(false);
  
  const [trayItems, setTrayItems] = useState([]);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Only initialize smooth scroll if not reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    }
  }, []);

  // Track desktop mouse glow
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 900);
    };

    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Tray cart handlers
  const handleAddItemToTray = (item) => {
    setTrayItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      setTrayItems((prev) => prev.filter((i) => i.id !== itemId));
    } else {
      setTrayItems((prev) =>
        prev.map((i) => (i.id === itemId ? { ...i, quantity: newQuantity } : i))
      );
    }
  };

  const handleClearTray = () => {
    setTrayItems([]);
  };

  const totalTrayCount = trayItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="musafir-app" style={{ position: 'relative', minHeight: '100vh' }}>
      
      {/* Loading Screen */}
      <LoadingScreen onLoaded={() => setIsLoading(false)} />

      {/* Tactile Paper Texture & Vignette */}
      <GrainOverlay />

      {/* Desktop Ambient Glow Cursor */}
      {isDesktop && (
        <div
          className="cursor-glow"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            opacity: isLoading ? 0 : 0.8
          }}
          aria-hidden="true"
        />
      )}

      {/* Sticky Header Navigation */}
      <Navbar onOpenReserve={() => setIsReserveOpen(true)} />

      {/* Main Storytelling Experience */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection onOpenReserve={() => setIsReserveOpen(true)} />

        {/* 2. Story Section */}
        <StorySection onOpenFullStory={() => setIsStoryModalOpen(true)} />

        {/* 3. Journey Map Section */}
        <JourneyMapSection />

        {/* 4. Signature Menu Section */}
        <MenuSection
          onAddItemToTray={handleAddItemToTray}
          onOpenFullMenu={() => setIsMenuModalOpen(true)}
          trayCount={totalTrayCount}
        />

        {/* 5. Illustrated Café Scene Section */}
        <CafeSceneSection />

        {/* 6. Gallery / Memory Cards Section */}
        <MemoryGallerySection />

        {/* 7. Visit Section */}
        <VisitSection onOpenReserve={() => setIsReserveOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenReserve={() => setIsReserveOpen(true)} />

      {/* Floating Order Tray Action Button */}
      {totalTrayCount > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 850
          }}
        >
          <button
            onClick={() => setIsTrayDrawerOpen(true)}
            className="btn btn-primary"
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-warm-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem'
            }}
          >
            <ShoppingBag size={18} />
            <span>Traveler’s Tray</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'var(--color-terracotta)',
                color: '#FFF',
                fontSize: '0.8rem',
                fontWeight: 700
              }}
            >
              {totalTrayCount}
            </span>
          </button>
        </div>
      )}

      {/* Modals & Overlays */}
      <ReservationModal
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
      />

      <FullStoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
      />

      <FullMenuModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        onAddItemToTray={handleAddItemToTray}
      />

      <OrderTrayDrawer
        isOpen={isTrayDrawerOpen}
        onClose={() => setIsTrayDrawerOpen(false)}
        trayItems={trayItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearTray={handleClearTray}
      />

    </div>
  );
}
