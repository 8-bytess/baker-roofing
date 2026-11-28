export default function CommercialPage({ setPage }) {
  const specs = [
    { label: 'Primary Membrane Systems', value: 'TPO, EPDM, Built-Up Roofing (BUR), Modified Bitumen' },
    { label: 'Metal Roofing Capabilities', value: 'Architectural Standing Seam, R-Panel, Flush Wall Panels' },
    { label: 'Roof Coating Systems', value: 'Liquid-Applied 100% Silicone & High-Solids Elastomeric (+10 to 15 Yrs)' },
    { label: 'Manufacturer Warranties', value: '10, 15, 20 & 30-Year NDL (No Dollar Limit) Warranties' },
    { label: 'Labor & Craftsmanship Warranty', value: 'Full Workmanship Warranty Backed by 21+ Years Local Presence' },
    { label: 'Accreditations', value: 'Owens Corning Preferred, Metal Roofing Alliance, BBB A+' },
    { label: 'Service Coverage', value: 'Dallas, Fort Worth, Arlington, Plano, Frisco, Irving, McKinney, Grand Prairie' }
  ];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="scrim">COMMERCIAL</div>
        <div className="wrap">
          <span className="eyebrow">Baker Roofing &amp; Construction</span>
          <h1 className="disp">Commercial<br />Roof Systems</h1>
          <div className="crumb">
            <button onClick={() => setPage('home')} className="border-0 bg-transparent p-0 text-reset" style={{ cursor: 'pointer' }}>Home</button>
            &nbsp;/&nbsp;
            <span>Commercial Roofing</span>
          </div>
        </div>
      </section>

      {/* SYSTEMS BREAKDOWN */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Engineered For Texas Demands</span>
              <h2 className="disp">Six commercial solutions.<br />Zero compromises.</h2>
            </div>
            <div className="sec-num">[ CAPABILITIES ]</div>
          </div>

          <div className="svc-grid">
            <div className="svc">
              <div className="ix">01</div>
              <h3>TPO Single-Ply<br />Membranes</h3>
              <p>Heat-welded thermoplastic polyolefin membranes providing superior UV reflection, energy cost reduction, and high resistance to chemical and oil exposure.</p>
            </div>

            <div className="svc">
              <div className="ix">02</div>
              <h3>EPDM Synthetic<br />Rubber</h3>
              <p>Proven 30+ year elastomeric compound. Exceptional elongation and thermal shock tolerance across freezing North Texas winters and scorching summers.</p>
            </div>

            <div className="svc">
              <div className="ix">03</div>
              <h3>Built-Up Roofing<br />(BUR) &amp; Mod-Bit</h3>
              <p>Multi-ply hot-asphalt and gravel systems providing heavy puncture resistance, ideal for buildings with high rooftop foot traffic and HVAC maintenance.</p>
            </div>

            <div className="svc">
              <div className="ix">04</div>
              <h3>Standing Seam<br />Metal Systems</h3>
              <p>Concealed-fastener architectural steel and aluminum roof systems. 130+ MPH wind uplift resistance and unmatched architectural longevity.</p>
            </div>

            <div className="svc">
              <div className="ix">05</div>
              <h3>Commercial Roof<br />Coatings (+10 Yrs)</h3>
              <p>Seamless monolithic liquid membranes applied over aged TPO or metal. Eliminates seams and ponding leaks for a fraction of full tear-off replacement cost.</p>
            </div>

            <div className="svc">
              <div className="ix">06</div>
              <h3>Preventative<br />Maintenance (PM)</h3>
              <p>Scheduled bi-annual core sampling, drain clearing, and seam sealing with customized lifespan schedules for proactive capital expenditure budgeting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED SPECIFICATIONS LIST */}
      <section className="sec sec-flush-top">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Engineering Specifications</span>
              <h2 className="disp">System standards &amp; warranty scope</h2>
            </div>
            <div className="sec-num">[ TECHNICAL DATA ]</div>
          </div>

          <dl className="spec-list">
            {specs.map((s, idx) => (
              <div key={idx}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FOUR PHASES COMMERCIAL WORKFLOW */}
      <section className="sec process">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Commercial Execution</span>
              <h2 className="disp">Four phases. Zero downtime.</h2>
            </div>
            <div className="sec-num">[ WORKFLOW ]</div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="n">01</div>
              <h3>Free Core Audit</h3>
              <p>Moisture scanning and core sampling to determine underlying deck insulation integrity before prescribing any replacement or repair.</p>
            </div>
            <div className="step">
              <div className="n">02</div>
              <h3>Engineering Scope</h3>
              <p>Detailed wind-uplift calculations, manufacturer spec compliance, and zero-variation written contract.</p>
            </div>
            <div className="step">
              <div className="n">03</div>
              <h3>Tear-Off &amp; Install</h3>
              <p>Safety-rigged commercial crews mobilize with minimal disruption to your tenant operations and daily commerce.</p>
            </div>
            <div className="step">
              <div className="n">04</div>
              <h3>NDL Warranty Issuance</h3>
              <p>Independent manufacturer rep inspection and warranty certification backed by Baker Roofing's 21-year Dallas standing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec cta">
        <div className="cta-scrim">COMMERCIAL</div>
        <div className="wrap cta-grid">
          <div>
            <span className="eyebrow">Protect Your Facility</span>
            <h2 className="disp">Request a free commercial<br />roof audit today.</h2>
            <p>
              Call our commercial estimators directly at <strong>855-ROOF-777</strong> or request a site visit. We service commercial properties throughout Dallas-Fort Worth and across Texas.
            </p>
          </div>
          <div>
            <button onClick={() => setPage('contact')} className="btn" style={{ padding: '20px 36px', fontSize: '18px', cursor: 'pointer' }}>
              Schedule Commercial Audit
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
