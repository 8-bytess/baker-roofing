import { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';

export default function Header({ activePage, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'residential', label: 'Residential' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNav = (id) => {
    setPage(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="head" className={scrolled ? 'scrolled' : ''}>
      <nav className="navbar navbar-expand-lg wrap nav" aria-label="Main">
        <button
          className="navbar-brand logo text-reset border-0 bg-transparent p-0 d-inline-flex align-items-center"
          onClick={() => handleNav('home')}
          style={{ cursor: 'pointer', fontFamily: '"Big Shoulders Display", sans-serif', letterSpacing: '0.04em' }}
        >
          <img
            src={logoImg}
            alt="Baker Roofing"
            style={{
              height: '48px',
              width: 'auto',
              maxHeight: '44px',
              objectFit: 'contain',
              display: 'inline-block',
              marginRight: '12px'
            }}
          />
          {/* <span>BAKER ROOFING</span> */}
        </button>

        <div className={`navbar-collapse ms-auto ${menuOpen ? 'show d-flex' : 'collapse'}`} id="navMenu">
          <button
            className="drawer-close"
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="6" y1="6" x2="18" y2="18"></line>
              <line x1="18" y1="6" x2="6" y2="18"></line>
            </svg>
          </button>

          <ul className="navbar-nav nav-links">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link border-0 bg-transparent text-uppercase ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => handleNav('contact')}
          className="btn nav-cta d-none d-lg-inline-flex"
          style={{ cursor: 'pointer' }}
        >
          Get Free Audit
          <span className="icon-arrow">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </button>

        <button
          className={`navbar-toggler burger ${menuOpen ? '' : 'collapsed'}`}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  );
}
