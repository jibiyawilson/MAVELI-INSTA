import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import InstagramProfile from './pages/InstagramProfile';
import LieDetectorPage from './pages/LieDetectorPage';
import ShaderPage from './pages/ShaderPage';
import DesignSystemPage from './pages/DesignSystemPage';
import UndevelopedFeatureModal from './components/UndevelopedFeatureModal';

export default function App() {
  const [activeRoute, setActiveRoute] = useState(() => {
    const hash = window.location.hash.replace('#/', '');
    if (['profile', 'lie-detector', 'shader', 'design-system'].includes(hash)) {
      return hash;
    }
    return 'profile';
  });

  const [showUndevelopedModal, setShowUndevelopedModal] = useState(false);

  const handleUndevelopedClick = () => {
    setShowUndevelopedModal(true);
  };

  useEffect(() => {
    window.location.hash = `#/${activeRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['profile', 'lie-detector', 'shader', 'design-system'].includes(hash)) {
        setActiveRoute(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Instagram Navigation Sidebar */}
      <Navbar 
        activeRoute={activeRoute} 
        setActiveRoute={setActiveRoute} 
        onUndevelopedClick={handleUndevelopedClick} 
      />

      {/* Render active route */}
      {activeRoute === 'profile' && (
        <InstagramProfile 
          setActiveRoute={setActiveRoute} 
          onUndevelopedClick={handleUndevelopedClick} 
        />
      )}

      {activeRoute === 'lie-detector' && (
        <LieDetectorPage 
          setActiveRoute={setActiveRoute} 
          onUndevelopedClick={handleUndevelopedClick} 
        />
      )}

      {activeRoute === 'shader' && (
        <ShaderPage 
          setActiveRoute={setActiveRoute} 
        />
      )}

      {activeRoute === 'design-system' && (
        <DesignSystemPage 
          setActiveRoute={setActiveRoute} 
        />
      )}

      {/* Global popup for undeveloped sections */}
      <UndevelopedFeatureModal 
        isOpen={showUndevelopedModal} 
        onClose={() => setShowUndevelopedModal(false)} 
      />
    </div>
  );
}

