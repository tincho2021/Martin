import React from 'react';

/**
 * Reusable 3D Floating Wireframe Cube
 */
export const Floating3DCube: React.FC<{ size?: number; color?: string; className?: string }> = ({
  size = 48,
  color = '#38bdf8',
  className = '',
}) => {
  return (
    <div
      className={`relative pointer-events-none select-none ${className}`}
      style={{ width: size, height: size, perspective: '600px' }}
    >
      <div
        className="w-full h-full relative transform-gpu animate-[spin_12s_linear_infinite]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
        >
          {/* Front Face */}
          <polygon points="25,25 75,25 75,75 25,75" fill="rgba(56, 189, 248, 0.08)" />
          {/* Back Face */}
          <polygon points="40,10 90,10 90,60 40,60" fill="rgba(52, 211, 153, 0.08)" stroke="#34d399" />
          {/* Connecting Edges */}
          <line x1="25" y1="25" x2="40" y2="10" />
          <line x1="75" y1="25" x2="90" y2="10" />
          <line x1="75" y1="75" x2="90" y2="60" />
          <line x1="25" y1="75" x2="40" y2="60" />
          {/* Center 3D Node */}
          <circle cx="57.5" cy="42.5" r="4" fill={color} />
        </svg>
      </div>
    </div>
  );
};

/**
 * Reusable 3D Floating Wireframe Octahedron / Diamond
 */
export const Floating3DOctahedron: React.FC<{ size?: number; color?: string; className?: string }> = ({
  size = 48,
  color = '#34d399',
  className = '',
}) => {
  return (
    <div
      className={`relative pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(52,211,153,0.5)] animate-[bounce_4s_ease-in-out_infinite]"
        fill="none"
        stroke={color}
        strokeWidth="2"
      >
        {/* Top Apex to Center Belt */}
        <polygon points="50,5 20,45 80,45" fill="rgba(52, 211, 153, 0.12)" />
        <polygon points="50,5 35,55 80,45" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" />
        {/* Bottom Apex to Center Belt */}
        <polygon points="50,95 20,45 80,45" fill="rgba(168, 85, 247, 0.1)" stroke="#a855f7" />
        <polygon points="50,95 35,55 80,45" fill="rgba(52, 211, 153, 0.1)" />
        {/* Internal Axis */}
        <line x1="50" y1="5" x2="50" y2="95" strokeDasharray="3 3" stroke="#a855f7" opacity="0.7" />
      </svg>
    </div>
  );
};

/**
 * Reusable 3D Floating Hexagonal Prism
 */
export const Floating3DHexPrism: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => {
  return (
    <div className={`relative pointer-events-none select-none ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_0_18px_rgba(6,182,212,0.6)] animate-[pulse_3s_ease-in-out_infinite]"
        fill="none"
        strokeWidth="2"
      >
        {/* Top Hexagon */}
        <polygon points="50,10 85,25 85,40 50,55 15,40 15,25" fill="rgba(6, 182, 212, 0.15)" stroke="#22d3ee" />
        {/* Bottom Hexagon */}
        <polygon points="50,45 85,60 85,75 50,90 15,75 15,60" fill="rgba(16, 185, 129, 0.1)" stroke="#34d399" />
        {/* Vertical Extrusion Lines */}
        <line x1="50" y1="10" x2="50" y2="45" stroke="#22d3ee" />
        <line x1="85" y1="25" x2="85" y2="60" stroke="#38bdf8" />
        <line x1="85" y1="40" x2="85" y2="75" stroke="#38bdf8" />
        <line x1="50" y1="55" x2="50" y2="90" stroke="#34d399" />
        <line x1="15" y1="40" x2="15" y2="75" stroke="#34d399" />
        <line x1="15" y1="25" x2="15" y2="60" stroke="#22d3ee" />
      </svg>
    </div>
  );
};

/**
 * Wrapper component that renders a 3D Chamfered Geometric Container with 3D Bevel Corners
 */
export const Geometric3DCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  glowColor?: 'emerald' | 'cyan' | 'purple' | 'amber';
}> = ({ children, className = '', glowColor = 'cyan' }) => {
  const glowStyles = {
    cyan: 'shadow-[0_12px_40px_rgba(6,182,212,0.25)] border-cyan-500/40 hover:border-cyan-400/80',
    emerald: 'shadow-[0_12px_40px_rgba(16,185,129,0.25)] border-emerald-500/40 hover:border-emerald-400/80',
    purple: 'shadow-[0_12px_40px_rgba(168,85,247,0.25)] border-purple-500/40 hover:border-purple-400/80',
    amber: 'shadow-[0_12px_40px_rgba(245,158,11,0.25)] border-amber-500/40 hover:border-amber-400/80',
  };

  return (
    <div className={`relative group transition-all duration-300 ${className}`}>
      {/* Outer 3D Extruded Bevel Border Shadow */}
      <div className="absolute -inset-[2px] bg-gradient-to-r from-cyan-500/30 via-emerald-500/20 to-purple-500/30 rounded-2xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

      {/* Main Card Container */}
      <div
        className={`relative bg-slate-950/90 backdrop-blur-2xl rounded-2xl border ${glowStyles[glowColor]} p-6 transition-all duration-300 transform group-hover:-translate-y-1`}
        style={{
          boxShadow:
            'inset 0 1.5px 0 0 rgba(255, 255, 255, 0.2), inset 0 -2px 0 0 rgba(0, 0, 0, 0.8), 0 20px 40px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* 3D Geometric Corner Brackets */}
        {/* Top-Left 3D Chamfer Corner */}
        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl-sm pointer-events-none shadow-[0_0_8px_rgba(56,189,248,0.8)]"></div>
        <div className="absolute top-1 left-1 w-2 h-2 bg-cyan-400/60 rounded-tl-xs pointer-events-none"></div>

        {/* Top-Right 3D Chamfer Corner */}
        <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr-sm pointer-events-none shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
        <div className="absolute top-1 right-1 w-2 h-2 bg-emerald-400/60 rounded-tr-xs pointer-events-none"></div>

        {/* Bottom-Left 3D Chamfer Corner */}
        <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-purple-400 rounded-bl-sm pointer-events-none shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div>
        <div className="absolute bottom-1 left-1 w-2 h-2 bg-purple-400/60 rounded-bl-xs pointer-events-none"></div>

        {/* Bottom-Right 3D Chamfer Corner */}
        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br-sm pointer-events-none shadow-[0_0_8px_rgba(56,189,248,0.8)]"></div>
        <div className="absolute bottom-1 right-1 w-2 h-2 bg-cyan-400/60 rounded-br-xs pointer-events-none"></div>

        {/* Card Content */}
        {children}
      </div>
    </div>
  );
};
