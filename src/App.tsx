import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home } from './pages/Home';
import { Manifesto } from './pages/Manifesto';
import { Deliverables } from './pages/Deliverables';
import { ArtworkDetail } from './pages/ArtworkDetail';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Show content after loading screen starts fading out
      setTimeout(() => {
        setShowContent(true);
      }, 100);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      {/* Loading Screen */}
      {isLoading && (
        <div 
          className={`fixed inset-0 z-[300] bg-void flex flex-col items-center justify-center transition-opacity duration-500 ${
            !isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="font-gothic text-4xl md:text-6xl text-bone mb-8 animate-pulse">
            VOID ARCHIVE
          </div>
          <div className="w-48 h-px bg-ink/30 relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-crimson animate-loading-bar" />
          </div>
          <div className="mt-4 font-mono-label text-xs text-ash tracking-[0.18em] uppercase">
            Loading...
          </div>
        </div>
      )}

      {/* Main Content */}
      <div 
        className={`transition-opacity duration-500 ${
          showContent ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/deliverables" element={<Deliverables />} />
            <Route path="/artwork/:id" element={<ArtworkDetail />} />
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;
