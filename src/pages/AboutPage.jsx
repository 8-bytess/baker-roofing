export default function AboutPage({ setPage }) {
  const credentials = [
    { title: 'Owens Corning Preferred Contractor', desc: 'Certified for top-tier residential craftsmanship, strict safety compliance, and extended manufacturer warranty backing.' },
    { title: 'CertainTeed Master Shingle Applicator', desc: 'Advanced credential representing highest mastery in shingle technology, ventilation, and roof deck mechanics.' },
    { title: 'Metal Roofing Alliance Member', desc: 'Recognized specialist in architectural standing seam, stone-coated steel, and severe weather metal roof design.' },
    { title: 'BBB A+ Accredited Business', desc: 'Over two decades maintaining an immaculate Better Business Bureau track record for integrity and client satisfaction.' },
    { title: 'Google Guaranteed Business', desc: 'Verified local business backed by Google guarantee with stellar 4.9-star homeowner feedback rating.' },
    { title: '21+ Years Continuous Operation', desc: 'Founded in Dallas in 2003 by Chris Baker. Permanent local presence — never transient storm chasers.' }
  ];

  const serviceAreas = [
    'Dallas', 'Fort Worth', 'Highland Park', 'University Park', 'Lakewood',
    'Frisco', 'Plano', 'McKinney', 'Allen', 'Southlake',
    'Arlington', 'Grand Prairie', 'Irving', 'Carrollton', 'Richardson',
    'Regional: Houston, Austin, San Antonio & Oklahoma City'
  ];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="scrim">ABOUT</div>
        <div className="wrap">
          <span className="eyebrow">Baker Roofing &amp; Construction</span>
          <h1 className="disp">Over 21 Years<br />On Texas Roofs</h1>
          <div className="crumb">
            <button onClick={() => setPage('home')} className="border-0 bg-transparent p-0 text-reset" style={{ cursor: 'pointer' }}>Home</button>
            &nbsp;/&nbsp;
            <span>About Us</span>
          </div>
        </div>
      </section>

      {/* CHRIS BAKER FOUNDING STORY */}
      <section className="sec">
        <div className="wrap about">
          <div className="about-img">
            <span className="tag">Founder &amp; Master Roofer</span>
            <img loading="lazy" src="/images/craftsman_crew.jpg" alt="Chris Baker and roofing construction crew in Dallas" />
          </div>
          <div>
            <span className="eyebrow">Founded In 2003</span>
            <h2 className="disp">Changing the reputation<br />of the roofing industry.</h2>
            <p>
              Baker Roofing &amp; Construction Inc. began as Baker Roofing in 2003. Chris Baker had spent years working for other roofing companies where he learned the trade inside and out — but he also witnessed an industry plagued by dishonest sales tactics, cut corners, and fly-by-night operators.
            </p>
            <p>
              Chris founded Baker Roofing with a radically simple mission: build an enduring company based on uncompromising honesty, personal loyalty, premium craftsmanship, and meticulous attention to detail.
            </p>
            <p>
              When hail hits, transient contractors flood into North Texas, take down payments, and disappear before the next storm. We are the exact opposite. We live here, we work here, and we stand behind every shingle and seam we install for decades to come.
            </p>
          </div>
        </div>
      </section>

      {/* CREDENTIALS GRID */}
      <section className="sec sec-flush-top">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Accreditations &amp; Proof</span>
              <h2 className="disp">Recognized excellence across Texas</h2>
            </div>
            <div className="sec-num">[ CREDENTIALS ]</div>
          </div>

          <div className="svc-grid">
            {credentials.map((c, idx) => (
              <div key={idx} className="svc">
                <div className="ix">0{idx + 1}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS MATRIX */}
      <section className="sec sec-flush-top">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Where We Build</span>
              <h2 className="disp">Dallas-Fort Worth &amp; regional centers</h2>
            </div>
            <div className="sec-num">[ SERVICE REGION ]</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {serviceAreas.map((area, idx) => (
              <div
                key={idx}
                style={{
                  border: '2px solid #16130F',
                  background: '#F7F4ED',
                  padding: '16px 20px',
                  fontFamily: '"Big Shoulders Display", sans-serif',
                  fontSize: '20px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: '#16130F',
                  letterSpacing: '0.04em'
                }}
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED CUSTOMER REVIEWS */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Client Feedback</span>
              <h2 className="disp">What Texas property owners say</h2>
            </div>
            <div className="sec-num">[ 4.9 RATING ]</div>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div style={{ border: '2px solid #16130F', padding: '28px', background: '#F7F4ED', height: '100%' }}>
                <div style={{ color: '#FF4A1C', fontSize: '20px', marginBottom: '8px' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: '#16130F', fontSize: '17px', lineHeight: 1.6 }}>
                  "Baker Construction was the GC for a whole house renovation project. We are completely satisfied with the end result and feel like we received good value for our investment. Through the 6 month process we always felt that the crew and the owner, Chris, were very focused on our ultimate satisfaction."
                </p>
                <div style={{ marginTop: '16px', fontWeight: 800, fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '19px' }}>
                  Terri Green • Whole Home &amp; Roof Restoration
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ border: '2px solid #16130F', padding: '28px', background: '#F7F4ED', height: '100%' }}>
                <div style={{ color: '#FF4A1C', fontSize: '20px', marginBottom: '8px' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: '#16130F', fontSize: '17px', lineHeight: 1.6 }}>
                  "Chris and his team are attentive to detail, work hard and clean up after themselves. Couldn’t be happier with our new roof. Name another roofer who magnetically sweeps your backyard for nails!"
                </p>
                <div style={{ marginTop: '16px', fontWeight: 800, fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '19px' }}>
                  Deanna Newman • Residential Shingle Replacement
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec cta">
        <div className="cta-scrim">INTEGRITY</div>
        <div className="wrap cta-grid">
          <div>
            <span className="eyebrow">Work With Dallas's Best</span>
            <h2 className="disp">Schedule your free inspection<br />with Chris Baker's team.</h2>
            <p>
              Experience the difference that honesty, transparent communication, and over two decades of roofing craftsmanship make.
            </p>
          </div>
          <div>
            <button onClick={() => setPage('contact')} className="btn" style={{ padding: '20px 36px', fontSize: '18px', cursor: 'pointer' }}>
              Get In Touch
              <span className="icon-arrow">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
