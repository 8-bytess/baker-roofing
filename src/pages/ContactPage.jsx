import { useState } from 'react';

export default function ContactPage({ setPage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: 'Residential Roof Inspection',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main">
      <section className="page-hero">
        <div className="scrim">CONTACT</div>
        <div className="wrap">
          <span className="eyebrow">Baker Roofing &amp; Construction</span>
          <h1 className="disp">Let's<br />Talk</h1>
          <div className="crumb">
            <button onClick={() => setPage('home')} className="border-0 bg-transparent p-0 text-reset" style={{ cursor: 'pointer' }}>Home</button>
            &nbsp;/&nbsp;
            <span>Contact</span>
          </div>
        </div>
      </section>

      {/* CONTACT INFO & FORM SECTION */}
      <section className="sec">
        <div className="wrap contact-grid">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2 className="disp contact-title">Start the<br />conversation</h2>
            <p className="contact-intro">
              Tell us about your property, current roofing symptoms, or storm history. We'll return with a clear scoping plan and a no-obligation written estimate.
            </p>

            <div style={{ marginTop: '36px' }}>
              <div style={{ marginBottom: '24px' }}>
                <span style={{ display: 'block', color: '#575A61', textTransform: 'uppercase', fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Emergency Hotline
                </span>
                <a href="tel:8557663777" style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '32px', fontWeight: 900, color: '#FF4A1C', textDecoration: 'none' }}>
                  855-ROOF-777
                </a>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <span style={{ display: 'block', color: '#575A61', textTransform: 'uppercase', fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Direct Email
                </span>
                <a href="mailto:info@baker-roofing.com" style={{ fontSize: '18px', fontWeight: 700, color: '#16130F', textDecoration: 'none' }}>
                  info@baker-roofing.com
                </a>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <span style={{ display: 'block', color: '#575A61', textTransform: 'uppercase', fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Dallas Headquarters
                </span>
                <p style={{ margin: 0, fontSize: '17px', color: '#16130F', fontWeight: 600 }}>
                  6507 Trammel Dr.<br />
                  Dallas, TX 75214
                </p>
                <p style={{ margin: '4px 0 0', color: '#575A61', fontSize: '14px' }}>
                  Fax: 866-733-5834
                </p>
              </div>

              <div>
                <span style={{ display: 'block', color: '#575A61', textTransform: 'uppercase', fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Operating Hours
                </span>
                <p style={{ margin: 0, fontSize: '15px', color: '#16130F' }}>
                  Mon – Fri: 7:00 AM – 6:00 PM<br />
                  Saturday: 8:00 AM – 2:00 PM<br />
                  <em>24/7 Emergency Dispatch for Active Leaks</em>
                </p>
              </div>
            </div>
          </div>

          <div>
            <form className="form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="form-status">
                  <h4 style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '24px', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Request Confirmed
                  </h4>
                  <p style={{ margin: 0 }}>
                    Thank you, {formData.name}. Our Dallas inspection dispatch team will reach out at {formData.phone || formData.email} within 2 hours to confirm your property visit.
                  </p>
                </div>
              ) : (
                <>
                  <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Michael Henderson"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="michael@example.com"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="phone">Phone number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(214) 555-0143"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="address">Property Address</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="e.g. 4210 Mockingbird Ln, Dallas, TX"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="service">Service Category</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      style={{ width: '100%', padding: '14px 16px', background: '#F7F4ED', border: '2px solid #16130F', fontFamily: 'inherit', fontSize: '16px' }}
                    >
                      <option value="Residential Roof Inspection">Residential Roof Inspection / Replacement</option>
                      <option value="Commercial TPO / Flat Roof">Commercial Flat Roof / TPO / Metal</option>
                      <option value="Emergency Leak Repair">Emergency Active Leak Dispatch / Tarping</option>
                      <option value="Hail Damage Insurance Claim">Hail &amp; Storm Damage Insurance Claim</option>
                      <option value="Roof Coating & Maintenance">Commercial Roof Coating (+10 Yrs)</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="message">Project Notes / Roof Symptoms</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the leak location, roof age, or recent hail storm..."
                      style={{ width: '100%', padding: '14px 16px', background: '#F7F4ED', border: '2px solid #16130F', fontFamily: 'inherit', fontSize: '16px' }}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn" style={{ width: '100%', marginTop: '14px', cursor: 'pointer' }}>
                    Submit Inspection Request
                    <span className="icon-arrow">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* MAP PANEL */}
      <section className="sec sec-flush-top">
        <div className="wrap">
          <div className="map-panel" role="img" aria-label="Stylised map showing Baker Roofing headquarters in Dallas TX">
            <svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="1200" height="340" fill="#2A2620"></rect>
              <g stroke="#16130F" strokeWidth="8" opacity="0.65">
                <line x1="-50" y1="60" x2="1250" y2="60"></line>
                <line x1="-50" y1="170" x2="1250" y2="170"></line>
                <line x1="-50" y1="280" x2="1250" y2="280"></line>
                <line x1="200" y1="-50" x2="200" y2="390"></line>
                <line x1="500" y1="-50" x2="500" y2="390"></line>
                <line x1="800" y1="-50" x2="800" y2="390"></line>
                <line x1="1050" y1="-50" x2="1050" y2="390"></line>
              </g>
              <g stroke="#FF4A1C" strokeWidth="3" opacity="0.4">
                <line x1="0" y1="170" x2="1200" y2="170"></line>
                <line x1="500" y1="0" x2="500" y2="340"></line>
              </g>
              <circle cx="500" cy="170" r="18" fill="#FF4A1C"></circle>
              <circle cx="500" cy="170" r="38" fill="none" stroke="#FF4A1C" strokeWidth="2" opacity="0.6"></circle>
            </svg>
            <div className="map-card">
              <strong>DALLAS HEADQUARTERS</strong>
              <span>6507 Trammel Dr., Dallas, TX 75214 • Tel: 855-ROOF-777</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
