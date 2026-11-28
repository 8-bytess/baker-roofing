import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CreativeLoader from './components/CreativeLoader';
import HomePage from './pages/HomePage';
import CommercialPage from './pages/CommercialPage';
import ResidentialPage from './pages/ResidentialPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { initSmoothScroll, getLenis } from './utils/smoothScroll';

// Module-level guard: ensures loader is shown ONLY on initial site entry.
// Internal React SPA page transitions (Commercial, About, Contact, Home)
// will NEVER trigger the loader again.
let isInitialLoaded = typeof window !== 'undefined' && sessionStorage.getItem('baker_3d_loaded') === 'true';

export default function App() {
  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#', '');
    const validPages = ['home', 'commercial', 'residential', 'services', 'about', 'contact'];
    return validPages.includes(hash) ? hash : 'home';
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [showInitialLoader, setShowInitialLoader] = useState(!isInitialLoaded);

  const handleLoaderComplete = () => {
    isInitialLoaded = true;
    setShowInitialLoader(false);
  };

  useEffect(() => {
    // Initialize momentum smooth scroll
    initSmoothScroll();

    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setPage = (page) => {
    setCurrentPage(page);
    window.location.hash = page;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <div className="app-container">
      {showInitialLoader && <CreativeLoader onComplete={handleLoaderComplete} />}
      <Header activePage={currentPage} setPage={setPage} />
      {currentPage === 'home' && <HomePage setPage={setPage} />}
      {currentPage === 'commercial' && <CommercialPage setPage={setPage} />}
      {currentPage === 'residential' && <ResidentialPage setPage={setPage} />}
      {currentPage === 'services' && <ServicesPage setPage={setPage} />}
      {currentPage === 'about' && <AboutPage setPage={setPage} />}
      {currentPage === 'contact' && <ContactPage setPage={setPage} />}
      <Footer setPage={setPage} />
    </div>
  );
}
