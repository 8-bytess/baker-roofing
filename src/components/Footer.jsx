export default function Footer({ setPage }) {
  const handleNav = (page) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="wrap">
        <div className="row g-4 foot-grid">
          <div className="col-lg-4 col-md-6">
            <button
              className="logo text-reset border-0 bg-transparent p-0 d-inline-flex align-items-center"
              onClick={() => handleNav('home')}
              style={{ cursor: 'pointer', fontFamily: '"Big Shoulders Display", sans-serif' }}
            >
              <i></i>BAKER ROOFING
            </button>
            <p className="foot-about">
              Commercial, residential and emergency storm restoration contractor. Licensed, insured, Owens Corning Preferred, and on Texas roofs since 2003.
            </p>
          </div>

          <nav className="col-lg-3 col-md-6 foot-col" aria-label="Services">
            <h2 className="foot-title">Services</h2>
            <button onClick={() => handleNav('commercial')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Commercial TPO & EPDM</button>
            <button onClick={() => handleNav('residential')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Residential Shingles & Slate</button>
            <button onClick={() => handleNav('commercial')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Standing Seam Metal</button>
            <button onClick={() => handleNav('services')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Emergency Leak Dispatch</button>
            <button onClick={() => handleNav('services')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Hail Damage & Insurance Claims</button>
          </nav>

          <nav className="col-lg-3 col-md-6 foot-col" aria-label="Company">
            <h2 className="foot-title">Company</h2>
            <button onClick={() => handleNav('about')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">About Chris Baker</button>
            <button onClick={() => handleNav('about')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">21+ Years In Texas</button>
            <button onClick={() => handleNav('about')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Certifications & A+ BBB</button>
            <button onClick={() => handleNav('contact')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Free Roof Inspection</button>
            <button onClick={() => handleNav('contact')} className="btn-link text-start p-0 border-0 bg-transparent text-reset d-block">Dallas HQ & Service Areas</button>
          </nav>

          <div className="col-lg-2 col-md-6 foot-col">
            <h2 className="foot-title">Contact</h2>
            <a href="mailto:info@baker-roofing.com">info@baker-roofing.com</a>
            <a href="tel:8557663777" style={{ color: '#FF4A1C', fontWeight: 800 }}>855-ROOF-777</a>
            <span style={{ color: '#BDB7A9', fontSize: '15px', display: 'block', marginTop: '6px' }}>
              6507 Trammel Dr.<br />Dallas, TX 75214
            </span>
          </div>
        </div>

        <div className="foot-bot">
          <span>© 2026 Baker Roofing & Construction Inc. All rights reserved. Dallas, Fort Worth & Oklahoma.</span>
          <span className="foot-legal">
            <a href="#head" onClick={(e) => { e.preventDefault(); handleNav('about'); }}>Licensing & Warranty</a>
            <a href="#head" onClick={(e) => { e.preventDefault(); handleNav('contact'); }}>Emergency Dispatch</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
