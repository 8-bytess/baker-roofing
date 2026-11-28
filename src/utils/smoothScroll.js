import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance = null;
let tickerListener = null;

/**
 * Initialize butter-smooth momentum scrolling across the entire website.
 * Fully synchronized with GSAP ScrollTrigger ticker and Three.js render frames.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return null;
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Silky exponential deceleration curve
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 0.85, // Calibrated touch multiplier so fast finger flicks don't over-accelerate
    infinite: false,
    autoRaf: false // Controlled via GSAP ticker for 100% sync
  });

  // Keep GSAP ScrollTrigger precisely synchronized with Lenis
  lenisInstance.on('scroll', ScrollTrigger.update);
  window.__lenis = lenisInstance;

  tickerListener = (time) => {
    if (lenisInstance) {
      lenisInstance.raf(time * 1000);
    }
  };

  gsap.ticker.add(tickerListener);
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

export function getLenis() {
  return lenisInstance;
}

export function destroySmoothScroll() {
  if (tickerListener) {
    gsap.ticker.remove(tickerListener);
    tickerListener = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
