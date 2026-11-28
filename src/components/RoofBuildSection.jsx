import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RoofBuildCanvas from './RoofBuildCanvas';
import PhaseTitleBadge from './PhaseTitleBadge';
import { SHORT_PHASE_TITLES } from '../constants/roofPhases';
import { getLenis } from '../utils/smoothScroll';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function RoofBuildSection({
  setPage,
  sectionRef,
  scrollProgress = 0,
  activePhaseIndex = 0,
  onPhaseChange
}) {
  const localRef = useRef(null);
  const containerRef = sectionRef || localRef;
  const [isExploded, setIsExploded] = useState(false);

  // Jump to specific phase on click with buttery smooth Lenis momentum
  const jumpToPhase = (phaseIdx) => {
    const st = ScrollTrigger.getById('anatomy-roof-trigger');
    if (!st) return;
    const targetProgress = (phaseIdx + 0.5) / 5;
    const start = st.start;
    const end = st.end;
    const targetScrollY = start + (end - start) * targetProgress;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetScrollY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  return (
    <section className="roof-build-section" ref={containerRef}>
      <div className="roof-build-container">
        {/* TOP HUD BAR */}
        <div className="roof-build-top-bar">
          <div className="roof-build-title-group">
            <span className="eyebrow" style={{ color: '#FF4A1C', marginBottom: '4px', display: 'inline-block' }}>
              [ INTERACTIVE 3D ANATOMY ]
            </span>
            <h2 className="disp" style={{ color: '#EEEAE1', margin: 0, fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1 }}>
              Engineered From Rafter To Ridge
            </h2>
          </div>

          {/* ACTION BUTTONS & EXPLODE TOGGLE */}
          <div className="roof-build-actions">
            <button
              onClick={() => setIsExploded(!isExploded)}
              className={`roof-action-btn ${isExploded ? 'active' : ''}`}
              title="Explode layers vertically to inspect the full architectural cross-section"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isExploded ? (
                  <>
                    <path d="M4 14l8-8 8 8" />
                    <path d="M4 20l8-8 8 8" />
                  </>
                ) : (
                  <>
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </>
                )}
              </svg>
              <span>{isExploded ? 'Collapse Anatomy' : 'Explode Layers'}</span>
            </button>

            <button
              onClick={() => setPage && setPage('contact')}
              className="btn btn-sm"
              style={{ padding: '8px 18px', fontSize: '15px' }}
            >
              Inspect My Roof
              <span className="icon-arrow">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* 3D CANVAS STAGE (UNOBSTRUCTED VIEW) */}
        <div className="roof-build-canvas-wrapper">
          <RoofBuildCanvas
            progress={scrollProgress}
            exploded={isExploded}
            onPhaseChange={onPhaseChange}
          />

          {/* KINETIC 1 TO 2 WORD PHASE TITLE */}
          <PhaseTitleBadge phaseIndex={activePhaseIndex} />
        </div>

        {/* BOTTOM STEP SCRUBBER TIMELINE */}
        <div className="roof-build-timeline">
          <div className="roof-timeline-progress-track">
            <div
              className="roof-timeline-progress-bar"
              style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
            />
          </div>

          <div className="roof-timeline-steps">
            {SHORT_PHASE_TITLES.map((p, idx) => {
              const isActive = activePhaseIndex === idx;
              const isPassed = scrollProgress >= (idx + 1) / 5;
              return (
                <button
                  key={p.num}
                  className={`roof-timeline-step-btn ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                  onClick={() => jumpToPhase(idx)}
                  title={`Jump to Phase ${p.num}: ${p.title}`}
                >
                  <span className="step-num">{p.num}</span>
                  <span className="step-text">{p.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
