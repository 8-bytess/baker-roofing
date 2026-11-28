export default function ServicesPage({ setPage }) {
  const repairServices = [
    {
      num: '01',
      title: 'Active Leak Isolation & Repair',
      desc: 'Pinpointing hard-to-find leaks around vent pipes, valleys, chimneys, and skylights. Fast permanent sealing that protects ceilings and drywall from mold.'
    },
    {
      num: '02',
      title: '24/7 Free Emergency Tarping',
      desc: 'Immediate protective tarping during active storm cycles to halt interior water infiltration while permanent repair logistics are coordinated.'
    },
    {
      num: '03',
      title: 'Hail & Wind Damage Restoration',
      desc: 'Detailed examination for shingle bruising, granule loss, cracked clay tiles, and dented flashings after North Texas hailstorms.'
    },
    {
      num: '04',
      title: 'Flashing, Vent & Chimney Rebuilds',
      desc: 'Over 70% of leaks occur at transitions. We replace rusty counter-flashing, lead boots, and cracked masonry sealant with heavy-gauge galvanized components.'
    },
    {
      num: '05',
      title: 'Storm Insurance Claims Navigation',
      desc: 'We provide itemized damage reports, photo documentation, and meet directly with your insurance adjuster on the roof to ensure fair scope coverage.'
    },
    {
      num: '06',
      title: 'Attic Ventilation & Moisture Control',
      desc: 'Resolving excessive attic heat buildup and condensation that prematurely cooks asphalt shingles from the underside.'
    }
  ];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="scrim">REPAIR</div>
        <div className="wrap">
          <span className="eyebrow">Baker Roofing &amp; Construction</span>
          <h1 className="disp">Roof Repair &amp;<br />Emergency Service</h1>
          <div className="crumb">
            <button onClick={() => setPage('home')} className="border-0 bg-transparent p-0 text-reset" style={{ cursor: 'pointer' }}>Home</button>
            &nbsp;/&nbsp;
            <span>Services &amp; Repair</span>
          </div>
        </div>
      </section>

      {/* REPAIR SERVICES GRID */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Fast Diagnostic Triage</span>
              <h2 className="disp">Rapid response.<br />Permanent restoration.</h2>
            </div>
            <div className="sec-num">[ REPAIR SERVICES ]</div>
          </div>

          <div className="svc-grid">
            {repairServices.map((r) => (
              <div key={r.num} className="svc">
                <div className="ix">{r.num}</div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMERGENCY DISPATCH STRIP */}
      <section className="sec sec-flush-top">
        <div className="wrap about">
          <div className="about-img">
            <span className="tag">Rapid Dispatch</span>
            <img loading="lazy" src="/images/repair_roofing.jpg" alt="Baker Roofing technician performing precise leak repair" />
          </div>
          <div>
            <span className="eyebrow">Active Leak Emergency?</span>
            <h2 className="disp">Call our emergency hotline directly:</h2>
            <p style={{ marginTop: '16px' }}>
              <a href="tel:8557663777" style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '48px', fontWeight: 900, color: '#FF4A1C', textDecoration: 'none', display: 'block', lineHeight: 1 }}>
                855-ROOF-777
              </a>
            </p>
            <p>
              When water is entering your home or facility, waiting days for a callback is not an option. Our Dallas technicians evaluate the damage and in most cases execute emergency leak stops while on site.
            </p>
            <ul className="check-list">
              <li><b>01</b> Free emergency tarping for repairs requiring scheduled rebuilds</li>
              <li><b>02</b> Digital photography of all damaged sections for your records and insurance</li>
              <li><b>03</b> Honest assessment: we never recommend full replacement if a repair will suffice</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIAL */}
      <section className="sec">
        <div className="wrap quote">
          <div className="mark">"</div>
          <blockquote>
            Chris is awesome.. Stands by their work. Professional, knowledgeable, eye for detail and honest. Ceiling caved in from rain storm. Chris's team saved the day.
          </blockquote>
          <div className="who">
            <b>Phil Shotland</b>
            <span>Dallas Property Owner • Verified Review</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec cta">
        <div className="cta-scrim">DISPATCH</div>
        <div className="wrap cta-grid">
          <div>
            <span className="eyebrow">Request Free Inspection</span>
            <h2 className="disp">Schedule your roof audit.<br />Zero obligation.</h2>
            <p>
              Contact Baker Roofing &amp; Construction today. We'll dispatch a licensed inspector to assess your roof and give you a written, itemized quote.
            </p>
          </div>
          <div>
            <button onClick={() => setPage('contact')} className="btn" style={{ padding: '20px 36px', fontSize: '18px', cursor: 'pointer' }}>
              Request Leak Inspection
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
