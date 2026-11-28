import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Ticker from '../components/Ticker';
import RoofBuildSection from '../components/RoofBuildSection';
import RoofBuildCanvas from '../components/RoofBuildCanvas';
import PhaseTitleBadge from '../components/PhaseTitleBadge';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ setPage }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', roofType: 'residential', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const heroRef = useRef(null);
  const roofRef = useRef(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const [heroPhaseIndex, setHeroPhaseIndex] = useState(0);
  const [roofProgress, setRoofProgress] = useState(0);
  const [roofPhaseIndex, setRoofPhaseIndex] = useState(0);

  // Guard refs to eliminate duplicate re-renders and repeated mount cycles on reload
  const prevHeroProgRef = useRef(0);
  const prevHeroPhaseRef = useRef(0);
  const prevRoofProgRef = useRef(0);
  const prevRoofPhaseRef = useRef(0);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    // Calibrated scroll distance so 5 phases have generous runway on mobile
    // Each phase gets ~440px on mobile so normal swipes don't blast through all phases in a split second
    const heroPinDist = isMobile ? '+=1500' : '+=1100';
    const roofPinDist = isMobile ? '+=2200' : '+=1300';
    const scrubVal = isMobile ? 0.75 : 0.35;

    const ctx = gsap.context(() => {
      // 1. Topmost trigger: Hero Section
      if (heroRef.current) {
        ScrollTrigger.create({
          id: 'hero-roof-trigger',
          trigger: heroRef.current,
          start: 'top top',
          end: heroPinDist,
          pin: true,
          pinSpacing: true,
          scrub: scrubVal,
          refreshPriority: 10, // Calculates first so lower elements receive exact offset
          onUpdate: (self) => {
            const p = self.progress;
            // Only update when progress actually changes to eliminate reload re-renders
            if (Math.abs(p - prevHeroProgRef.current) > 0.003) {
              prevHeroProgRef.current = p;
              setHeroProgress(p);
            }
            const idx = Math.min(4, Math.floor(p * 5));
            if (idx !== prevHeroPhaseRef.current) {
              prevHeroPhaseRef.current = idx;
              setHeroPhaseIndex(idx);
            }
          }
        });
      }

      // 2. Downstream trigger: Dedicated Anatomy Section
      if (roofRef.current) {
        ScrollTrigger.create({
          id: 'anatomy-roof-trigger',
          trigger: roofRef.current,
          start: 'top top',
          end: roofPinDist,
          pin: true,
          pinSpacing: true,
          scrub: scrubVal,
          refreshPriority: 1, // Calculates after hero pin-spacing is established
          onUpdate: (self) => {
            const p = self.progress;
            if (Math.abs(p - prevRoofProgRef.current) > 0.003) {
              prevRoofProgRef.current = p;
              setRoofProgress(p);
            }
            const idx = Math.min(4, Math.floor(p * 5));
            if (idx !== prevRoofPhaseRef.current) {
              prevRoofPhaseRef.current = idx;
              setRoofPhaseIndex(idx);
            }
          }
        });
      }
    });

    // Recalculate layout once when external images load
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main">
      {/* 1. HERO SECTION */}
      <section className="hero" ref={heroRef}>
        <div className="scrim">EST. 2003</div>
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Dallas Commercial &amp; Residential Roofers</span>
            <h1 className="disp">
              <span className="ln">We Build</span>
              <span className="ln"><span className="outline">Roofs</span> That</span>
              <span className="ln">Out<span className="o">last</span> Texas Weather</span>
            </h1>
            <p className="hero-sub">
              From severe spring hail to 105° summer heat — Baker Roofing &amp; Construction delivers commercial TPO, residential architectural shingles, and storm restoration engineered for fifty years of structural defense, not the next inspection.
            </p>
            <div className="hero-cta">
              <button
                onClick={() => setPage('contact')}
                className="btn"
                style={{ cursor: 'pointer' }}
              >
                Schedule Free Audit
                <span className="icon-arrow">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </button>
              <button
                onClick={() => setPage('services')}
                className="btn ghost"
                style={{ cursor: 'pointer' }}
              >
                View Capabilities
              </button>
            </div>
          </div>
          <div className="hero-visual hero-3d-visual">
            <div className="hero-canvas-wrap">
              <RoofBuildCanvas
                progress={heroProgress}
                transparent={true}
              />
              <PhaseTitleBadge phaseIndex={heroPhaseIndex} />
            </div>
            <div className="hero-badge">
              <div className="n">21+</div>
              <div className="l">Years In Dallas</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="sec sec-flush-bottom">
        <div className="wrap">
          <div className="stats">
            <div className="stat">
              <div className="n">21<em>+</em></div>
              <div className="l">Years In Operation (Est. 2003)</div>
            </div>
            <div className="stat">
              <div className="n">4.9<em>★</em></div>
              <div className="l">Verified Google Reviews</div>
            </div>
            <div className="stat">
              <div className="n">100<em>%</em></div>
              <div className="l">Free Written Roof Audits</div>
            </div>
            <div className="stat">
              <div className="n">A<em>+</em></div>
              <div className="l">BBB Accredited Business</div>
            </div>
          </div>
        </div>
      </section>

      {/* RUNNING TICKER */}
      <Ticker />

      {/* 3. CAPABILITIES / SERVICES GRID */}
      <section className="sec" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2 className="disp">Full-stack roofing, start to finish</h2>
            </div>
            <div className="sec-num">[ CAPABILITIES ]</div>
          </div>
          <div className="svc-grid">
            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('commercial')}>
              <div className="ix">01</div>
              <h3>Commercial<br />Roof Systems</h3>
              <p>TPO, EPDM, Built-Up Roofing (BUR), and modified bitumen for logistics centers, retail, and office complexes across North Texas.</p>
              <div className="arrow">
                Explore Commercial <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>

            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('residential')}>
              <div className="ix">02</div>
              <h3>Residential<br />Shingles &amp; Slate</h3>
              <p>Owens Corning Preferred architectural shingles, Class 4 impact resistance, genuine slate, and durable concrete tile roofs.</p>
              <div className="arrow">
                Explore Residential <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>

            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('services')}>
              <div className="ix">03</div>
              <h3>Emergency Leak<br />Dispatch &amp; Repair</h3>
              <p>Fast on-site triage, leak containment, free storm tarping, and permanent flashing, skylight, and chimney restores.</p>
              <div className="arrow">
                Repair Services <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>

            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('commercial')}>
              <div className="ix">04</div>
              <h3>Standing Seam<br />Metal Roofing</h3>
              <p>Member of the Metal Roofing Alliance. Ultra-high wind and hail tolerance with lifetime architectural aesthetics.</p>
              <div className="arrow">
                Metal Systems <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>

            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('commercial')}>
              <div className="ix">05</div>
              <h3>Commercial Roof<br />Coatings (+10 Yrs)</h3>
              <p>Liquid-applied silicone and elastomeric membrane restorations that renew weatherproofing at a fraction of full replacement.</p>
              <div className="arrow">
                Roof Coatings <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>

            <div className="svc" style={{ cursor: 'pointer' }} onClick={() => setPage('services')}>
              <div className="ix">06</div>
              <h3>Storm Damage &amp;<br />Insurance Claims</h3>
              <p>Digital damage logs and itemized insurance estimates. Never storm chasers — Texas craftsmen who stand by you through completion.</p>
              <div className="arrow">
                Storm Claims <span className="icon-arrow"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT / CRAFTSMANSHIP SECTION */}
      <section className="sec sec-flush-top">
        <div className="wrap about">
          <div className="about-img">
            <span className="tag">On Texas Roofs Since '03</span>
            <img loading="lazy" src="/images/craftsman_crew.jpg" alt="Baker Roofing crew inspecting rooftop structure" />
          </div>
          <div>
            <span className="eyebrow">Why Baker Roofing</span>
            <h2 className="disp">Built by craftsmen<br />who build</h2>
            <p>
              We're not a sales brokerage that flips leads or storm chasers who vanish when the sun comes out. Chris Baker founded this company in 2003 with a singular mandate: treat every roof like our own family's shelter.
            </p>
            <ul className="check-list">
              <li><b>01</b> Fixed, transparent written estimates with zero surprise variation fees</li>
              <li><b>02</b> In-house trained crews; Owens Corning Preferred Contractor accreditation</li>
              <li><b>03</b> Complete insurance adjuster management &amp; storm documentation</li>
              <li><b>04</b> Rigorous clean-up protocol — magnetic backyard sweeps for 100% nail-free safety</li>
            </ul>
            <div style={{ marginTop: '28px' }}>
              <button onClick={() => setPage('about')} className="btn">
                Read Chris Baker's Story
                <span className="icon-arrow">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WORK / PORTFOLIO SECTION */}
      <section className="sec sec-flush-top" id="work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="disp">Steel, shingles<br />&amp; proof</h2>
            </div>
            <div className="sec-num">[ PORTFOLIO ]</div>
          </div>
          <div className="proj-grid">
            <div className="proj p-a" style={{ cursor: 'pointer' }} onClick={() => setPage('commercial')}>
              <img src="/images/commercial_roofing.jpg" alt="Commercial TPO installation Dallas" loading="lazy" />
              <div className="meta">
                <div className="c">Commercial TPO</div>
                <h3>Dallas Metro Logistics Hub — 85,000 Sq Ft</h3>
              </div>
            </div>

            <div className="proj p-b" style={{ cursor: 'pointer' }} onClick={() => setPage('residential')}>
              <img src="/images/residential_roofing.jpg" alt="Residential architectural roofing in Lakewood" loading="lazy" />
              <div className="meta">
                <div className="c">Residential Shingles</div>
                <h3>Lakewood Historic Slate &amp; Composite Re-Roof</h3>
              </div>
            </div>

            <div className="proj p-c" style={{ cursor: 'pointer' }} onClick={() => setPage('commercial')}>
              <img src="/images/metal_roofing.jpg" alt="Highland park standing seam metal roof" loading="lazy" />
              <div className="meta">
                <div className="c">Standing Seam Metal</div>
                <h3>Highland Park Architectural Residence</h3>
              </div>
            </div>

            <div className="proj p-d" style={{ cursor: 'pointer' }} onClick={() => setPage('services')}>
              <img src="/images/repair_roofing.jpg" alt="Storm restoration and roof inspection Dallas" loading="lazy" />
              <div className="meta">
                <div className="c">Storm Restoration</div>
                <h3>Frisco Commercial Hail Triage &amp; Skylight Rebuild</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D SCROLL-DRIVEN ROOF ANATOMY & BUILD */}
      <RoofBuildSection
        setPage={setPage}
        sectionRef={roofRef}
        scrollProgress={roofProgress}
        activePhaseIndex={roofPhaseIndex}
      />

      {/* 6. PROCESS SECTION */}
      <section className="sec process">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">How We Work</span>
              <h2 className="disp">Four phases. Zero guesswork.</h2>
            </div>
            <div className="sec-num">[ PROCESS ]</div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="n">01</div>
              <h3>Audit &amp; Photo Report</h3>
              <p>We climb your roof, inspect decking, vents, and flashings, and deliver an itemized photographic report.</p>
            </div>
            <div className="step">
              <div className="n">02</div>
              <h3>Engineering Scope</h3>
              <p>We determine wind/impact ratings, match manufacturer warranties, and provide an all-inclusive fixed estimate.</p>
            </div>
            <div className="step">
              <div className="n">03</div>
              <h3>Precision Build</h3>
              <p>Master crews mobilize on time, tear off old decking safely, install superior barriers, and clean up every nail.</p>
            </div>
            <div className="step">
              <div className="n">04</div>
              <h3>Final Sign-off</h3>
              <p>Chris Baker's team audits the finished roof, submits manufacturer warranty paperwork, and reviews maintenance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AUTHENTIC TESTIMONIAL QUOTE */}
      <section className="sec">
        <div className="wrap quote">
          <div className="mark">"</div>
          <blockquote>
            When I had a hole in my roof, Baker Roofing came to the rescue. They did it right the first time. They installed matching shingles, touched up paint, reinstalled the gutter, and picked up random nails that landed in my backyard. Name another roofer who does that! I would rehire Baker Roofing in a nanosecond.
          </blockquote>
          <div className="who">
            <b>Daniel O'Grady</b>
            <span>Dallas Homeowner • Verified 5-Star Google Review</span>
          </div>
        </div>
      </section>

      {/* 8. CTA & INSPECTION BOOKING */}
      <section className="sec cta" id="cta-section">
        <div className="cta-scrim">SECURE</div>
        <div className="wrap cta-grid">
          <div>
            <span className="eyebrow">Let's Secure Your Property</span>
            <h2 className="disp">Got a damaged roof?<br />Let's secure it.</h2>
            <p>
              Send your details below. Our Dallas inspection team will arrive within 24-48 hours with a full photographic assessment and a no-pressure written plan.
            </p>
            <div style={{ marginTop: '24px' }}>
              <p style={{ color: '#EEEAE1', fontSize: '15px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                Direct Emergency Hotline:
              </p>
              <a href="tel:8557663777" style={{ color: '#FF4A1C', fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '32px', fontWeight: 900, textDecoration: 'none' }}>
                855-ROOF-777
              </a>
            </div>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-status">
                <h4 style={{ fontFamily: '"Big Shoulders Display", sans-serif', fontSize: '24px', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Inspection Request Received
                </h4>
                <p style={{ margin: 0 }}>
                  Thank you! A Baker Roofing technical specialist will call you shortly at {formData.phone || 'your number'} to confirm your inspection time.
                </p>
              </div>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="cta-name">Full name</label>
                  <input
                    id="cta-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Miller"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cta-email">Email address</label>
                  <input
                    id="cta-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cta-phone">Phone number</label>
                  <input
                    id="cta-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(214) 555-0199"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cta-address">Dallas-Fort Worth Property Address</label>
                  <input
                    id="cta-address"
                    name="address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street, City, Zip"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cta-roof-type">Project Requirement</label>
                  <select
                    id="cta-roof-type"
                    name="roofType"
                    value={formData.roofType}
                    onChange={(e) => setFormData({ ...formData, roofType: e.target.value })}
                    style={{ width: '100%', padding: '14px 16px', background: '#F7F4ED', border: '2px solid #16130F', fontFamily: 'inherit', fontSize: '16px' }}
                  >
                    <option value="residential">Residential Roof Inspection / Replacement</option>
                    <option value="commercial">Commercial Flat Roof / TPO / Metal</option>
                    <option value="emergency">Emergency Active Leak / Storm Tarping</option>
                    <option value="maintenance">Preventative Commercial Maintenance</option>
                  </select>
                </div>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '12px', cursor: 'pointer' }}>
                  Request Free Inspection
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
      </section>
    </main>
  );
}
