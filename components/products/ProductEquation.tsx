import RotatingCube from "@/components/RotatingCube";

/**
 * 30° isometric visual equation for CFLabs OS:
 * [Customer enquiry] + [CFLabs OS] = [Ready quote draft]
 */
export default function ProductEquation() {
  return (
    <div
      className="growth-diagram"
      role="img"
      aria-label="Visual diagram: Customer enquiry plus CFLabs OS equals a ready quote draft"
    >
      {/* Node 1: Customer enquiry (30° isometric message slab) */}
      <div className="growth-node">
        <div className="growth-icon-stage">
          <svg className="growth-iso-svg" viewBox="0 0 200 200" width="116" height="116" aria-hidden="true">
            {/* Ground shadow */}
            <polygon points="100,142 166,170 100,198 34,170" fill="currentColor" fillOpacity="0.14" />
            {/* Message slab — top roof */}
            <polygon points="100,44 164,76 100,108 36,76" fill="currentColor" />
            {/* Message slab — left lit face */}
            <polygon points="36,76 100,108 100,124 36,92" fill="currentColor" fillOpacity="0.86" />
            {/* Message slab — right shaded face */}
            <polygon points="100,108 164,76 164,92 100,124" fill="currentColor" fillOpacity="0.64" />
            {/* Three-dot message cutout on the roof */}
            <polygon points="84,62 94,67 84,72 74,67" fill="var(--bg-canvas)" />
            <polygon points="100,70 116,78 100,86 84,78" fill="var(--accent-primary)" />
            <polygon points="116,86 126,91 116,96 106,91" fill="var(--bg-canvas)" />
            {/* Signal tail */}
            <polygon points="60,100 76,108 60,126 60,100" fill="var(--accent-primary)" />
          </svg>
        </div>
        <span className="growth-node-title">Enquiry</span>
        <span className="growth-node-sub">WhatsApp &amp; email</span>
      </div>

      {/* Operator: + */}
      <div className="growth-op" aria-hidden="true">
        <svg viewBox="0 0 28 28" width="24" height="24">
          <path d="M14 5v18M5 14h18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
        </svg>
      </div>

      {/* Node 2: CFLabs OS (3D rotating C·Q·I cube) */}
      <div className="growth-node">
        <div className="growth-icon-stage">
          <RotatingCube className="growth-cube-svg" size={116} speed={0.5} />
        </div>
        <span className="growth-node-title">CFLabs OS</span>
        <span className="growth-node-sub">Lab context, always on</span>
      </div>

      {/* Operator: = */}
      <div className="growth-op growth-op-eq" aria-hidden="true">
        <svg viewBox="0 0 28 28" width="24" height="24">
          <path d="M5 10.5h18M5 17.5h18" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="square" />
        </svg>
      </div>

      {/* Node 3: Ready quote draft (30° isometric document) */}
      <div className="growth-node growth-node-result">
        <div className="growth-icon-stage">
          <svg className="growth-iso-svg" viewBox="0 0 200 200" width="116" height="116" aria-hidden="true">
            {/* Ground shadow */}
            <polygon points="100,150 166,178 100,198 34,178" fill="currentColor" fillOpacity="0.14" />
            {/* Stacked sheet behind */}
            <polygon points="100,52 158,80 100,108 42,80" fill="currentColor" fillOpacity="0.28" />
            {/* Document — top roof */}
            <polygon points="100,36 164,68 100,100 36,68" fill="currentColor" />
            {/* Document — left lit face */}
            <polygon points="36,68 100,100 100,152 36,120" fill="currentColor" fillOpacity="0.86" />
            {/* Document — right shaded face */}
            <polygon points="100,100 164,68 164,120 100,152" fill="currentColor" fillOpacity="0.64" />
            {/* Text lines cut into the left face */}
            <polygon points="48,88 92,110 92,117 48,95" fill="var(--bg-canvas)" />
            <polygon points="48,102 92,124 92,131 48,109" fill="var(--bg-canvas)" />
            <polygon points="48,116 76,130 76,137 48,123" fill="var(--bg-canvas)" />
            {/* Approved total signalling on the right face */}
            <polygon points="108,112 156,88 156,98 108,122" fill="var(--accent-primary)" />
            {/* Quote stamp on the roof */}
            <polygon points="100,52 120,62 100,72 80,62" fill="var(--accent-primary)" />
          </svg>
        </div>
        <span className="growth-node-title growth-node-title-accent">Quote draft</span>
        <span className="growth-node-sub">Ready for review</span>
      </div>
    </div>
  );
}
