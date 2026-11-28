export default function ResidentialPage({ setPage }) {
  const materials = [
    {
      num: '01',
      title: 'Owens Corning Preferred Shingles',
      desc: 'Architectural composite dimensional shingles. Multi-layered fiberglass construction with StreakGuard algae protection and 130 MPH wind resistance.'
    },
    {
      num: '02',
      title: 'Class 4 Impact Resistant Systems',
      desc: 'Tested against steel ball drops simulating 2-inch Texas hail. Eligible for significant annual homeowner insurance premium discounts across Texas.'
    },
    {
      num: '03',
      title: 'Stone-Coated Steel Roofing',
      desc: 'The ultimate shield: combining the aesthetic charm of traditional wood shake or tile with the unmatched structural toughness of galvanized steel.'
    },
    {
      num: '04',
      title: 'Spanish Clay & Concrete Tile',
      desc: 'Timeless Mediterranean aesthetics engineered for high thermal insulation and fireproof resilience. Heavy structural fastening against Texas gust winds.'
    },
    {
      num: '05',
      title: 'Genuine & Synthetic Slate',
      desc: 'Luxurious estate roofing with authentic natural stone or polymer synthetic slate. Century-grade elegance and complete rot resistance.'
    },
    {
      num: '06',
      title: 'Seamless Gutters & Attic Ventilation',
      desc: 'Custom continuous 6-inch aluminum gutters, heavy-gauge downspouts, and balanced ridge-to-soffit airflow systems preventing heat build-up.'
    }
  ];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="scrim">RESIDENTIAL</div>
        <div className="wrap">
          <span className="eyebrow">Baker Roofing &amp; Construction</span>
          <h1 className="disp">Residential<br />Roof Systems</h1>
          <div className="crumb">
            <button onClick={() => setPage('home')} className="border-0 bg-transparent p-0 text-reset" style={{ cursor: 'pointer' }}>Home</button>
            &nbsp;/&nbsp;
            <span>Residential Roofing</span>
          </div>
        </div>
      </section>

      {/* MATERIALS GRID */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Shelter For Generations</span>
              <h2 className="disp">Proven materials.<br />Master craftsman install.</h2>
            </div>
            <div className="sec-num">[ MATERIALS ]</div>
          </div>

          <div className="svc-grid">
            {materials.map((m) => (
              <div key={m.num} className="svc">
                <div className="ix">{m.num}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESIDENTIAL STANDARDS & WORKMANSHIP */}
      <section className="sec sec-flush-top">
        <div className="wrap about">
          <div className="about-img">
            <span className="tag">Owens Corning Preferred</span>
            <img loading="lazy" src="/images/residential_roofing.jpg" alt="Residential architectural roofing in Dallas" />
          </div>
          <div>
            <span className="eyebrow">The Baker Guarantee</span>
            <h2 className="disp">Your home is your sanctuary.<br />We treat it that way.</h2>
            <p>
              A roof replacement shouldn't feel like a construction disaster. Chris Baker's crews adhere to rigid property protection standards on every Dallas home:
            </p>
            <ul className="check-list">
              <li><b>01</b> Complete landscaping and driveway tarping before any tear-off begins</li>
              <li><b>02</b> Triple magnetic nail sweeps across lawns, flowerbeds, and driveways</li>
              <li><b>03</b> Ice and water barrier installed at all eaves, valleys, and vulnerable penetrations</li>
              <li><b>04</b> Direct personal oversight from a dedicated local project manager</li>
            </ul>
            <div style={{ marginTop: '28px' }}>
              <button onClick={() => setPage('contact')} className="btn">
                Schedule Residential Audit
                <span className="icon-arrow">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec cta">
        <div className="cta-scrim">RESIDENCE</div>
        <div className="wrap cta-grid">
          <div>
            <span className="eyebrow">Zero Pressure Written Estimates</span>
            <h2 className="disp">Need a new roof or storm check?<br />Let's inspect it.</h2>
            <p>
              Book your complimentary 21-point roof audit. We provide clear digital photography of your roof's condition with zero pushy sales tactics.
            </p>
          </div>
          <div>
            <button onClick={() => setPage('contact')} className="btn" style={{ padding: '20px 36px', fontSize: '18px', cursor: 'pointer' }}>
              Book Inspection Now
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
