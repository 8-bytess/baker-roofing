import { SHORT_PHASE_TITLES } from '../constants/roofPhases';

export default function PhaseTitleBadge({ phaseIndex = 0, style = {} }) {
  const phase = SHORT_PHASE_TITLES[phaseIndex] || SHORT_PHASE_TITLES[0];

  return (
    <div className="kinetic-phase-badge" style={style}>
      <div className="kinetic-badge-header">
        <span className="kinetic-dot" />
        <span className="kinetic-num">PHASE {phase.num}</span>
      </div>
      <div className="kinetic-title-mask">
        <span key={phaseIndex} className="kinetic-title-text kinetic-slide-in">
          {phase.title}
        </span>
      </div>
      <div key={`line-${phaseIndex}`} className="kinetic-underline kinetic-wipe-in" />
    </div>
  );
}
