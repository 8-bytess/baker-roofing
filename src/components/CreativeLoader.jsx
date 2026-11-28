import { useState, useEffect, useRef } from 'react';
import logoImg from '../assets/logo.png';
import '../styles/loader.css';

// Module-level guard: ensures loader is shown ONLY on first visit in the React SPA.
// Page changes between Home, Commercial, Residential, Services, About, Contact
// will NEVER trigger the loader again!
let hasLoadedOnce = typeof window !== 'undefined' && sessionStorage.getItem('baker_3d_loaded') === 'true';

const STATUS_MESSAGES = [
  'CALIBRATING TEXAS HIGH-NOON LIGHTING MATRIX...',
  'SYNTHESIZING PROCEDURAL TIMBER & APA OSB GRAIN...',
  'GENERATING SYNTHETIC BARRIER & SHINGLE COURSES...',
  'COMPILING SHADERS & STRUCTURAL 3D MESHES...',
  'INITIALIZING GSAP SCROLL-DRIVEN TIMELINE...',
  'ARCHITECTURAL 3D ANATOMY READY'
];

export default function CreativeLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_MESSAGES[0]);
  const [isExiting, setIsExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(hasLoadedOnce);
  const threeReadyRef = useRef(false);

  useEffect(() => {
    if (hasLoadedOnce) return;

    // Listen for Three.js initial render completion event
    const handleThreeReady = () => {
      threeReadyRef.current = true;
    };
    window.addEventListener('baker-threejs-ready', handleThreeReady);

    let currentProgress = 0;
    const interval = setInterval(() => {
      if (!threeReadyRef.current) {
        // Natural progress climbing up to 88% while waiting for Three.js render
        if (currentProgress < 88) {
          currentProgress += Math.floor(Math.random() * 8) + 4;
          if (currentProgress > 88) currentProgress = 88;
        }
      } else {
        // Three.js is ready! Accelerate to 100%
        currentProgress += 12;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setStatusText(STATUS_MESSAGES[STATUS_MESSAGES.length - 1]);
          setProgress(100);

          // Mark loaded so page changes in React SPA never show loader again
          hasLoadedOnce = true;
          sessionStorage.setItem('baker_3d_loaded', 'true');

          // Trigger smooth curtain exit
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              setIsFinished(true);
              if (onComplete) onComplete();
            }, 850);
          }, 350);
          return;
        }
      }

      setProgress(currentProgress);

      // Rotate technical telemetry status messages
      const msgIdx = Math.min(
        STATUS_MESSAGES.length - 2,
        Math.floor((currentProgress / 90) * (STATUS_MESSAGES.length - 2))
      );
      setStatusText(STATUS_MESSAGES[msgIdx]);
    }, 60);

    // Failsafe timer: ensure loader never hangs if WebGL context creation takes longer
    const failsafe = setTimeout(() => {
      threeReadyRef.current = true;
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(failsafe);
      window.removeEventListener('baker-threejs-ready', handleThreeReady);
    };
  }, [onComplete]);

  if (isFinished || hasLoadedOnce) return null;

  return (
    <div className={`baker-loader-screen ${isExiting ? 'exit' : ''}`} role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
      <div className="baker-loader-content">
        {/* Animated Blueprint Roof Truss Isometric Drawing */}
        <svg className="baker-truss-svg" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base tie beam */}
          <line x1="10" y1="80" x2="150" y2="80" className="truss-line" />
          {/* Left rafter */}
          <line x1="10" y1="80" x2="80" y2="20" className="truss-accent" />
          {/* Right rafter */}
          <line x1="80" y1="20" x2="150" y2="80" className="truss-accent" />
          {/* King post */}
          <line x1="80" y1="20" x2="80" y2="80" className="truss-line" />
          {/* Internal web struts */}
          <line x1="45" y1="50" x2="80" y2="80" className="truss-line" />
          <line x1="115" y1="50" x2="80" y2="80" className="truss-line" />
          <line x1="45" y1="80" x2="80" y2="20" className="truss-line" />
          <line x1="115" y1="80" x2="80" y2="20" className="truss-line" />
          {/* Glowing Apex Node */}
          <circle cx="80" cy="20" r="4.5" className="truss-pulse-node" />
          <circle cx="10" cy="80" r="3.5" fill="#EEEAE1" opacity="0.6" />
          <circle cx="150" cy="80" r="3.5" fill="#EEEAE1" opacity="0.6" />
        </svg>

        {/* Brand Logo */}
        <img src={logoImg} alt="Baker Roofing Logo" className="baker-loader-logo" />

        <span className="baker-loader-eyebrow">[ ARCHITECTURAL 3D ANATOMY ]</span>
        <h1 className="baker-loader-title">Engineered Structural Defense</h1>

        {/* Progress Gauge */}
        <div className="baker-loader-meter-wrap">
          <div className="baker-loader-track">
            <div className="baker-loader-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="baker-loader-meta">
            <div className="baker-loader-telemetry">{statusText}</div>
            <div className="baker-loader-percent">{String(progress).padStart(2, '0')}%</div>
          </div>
        </div>
      </div>

      <div className="baker-loader-footer">
        <span>EST. 2003</span>
        <span>•</span>
        <span>DALLAS, TEXAS</span>
        <span>•</span>
        <span>COMMERCIAL &amp; RESIDENTIAL</span>
      </div>
    </div>
  );
}
