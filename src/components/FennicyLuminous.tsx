import React, { useState } from 'react';
import { Sparkles, Power, Zap, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FennicyLuminous: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    setIsActive(!isActive);
    setTimeout(() => {
      setIsAnimating(false);
    }, 1200);
  };

  return (
    <section className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-[#080a0f] via-[#071122] to-[#071022] overflow-hidden border-t border-b border-blue-900/20">
      {/* Background Ambient Radial Glows */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[350px] sm:h-[450px] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 ${
          isActive
            ? 'bg-gradient-to-r from-amber-500/15 via-cyan-500/20 to-blue-600/25 scale-110'
            : 'bg-gradient-to-r from-blue-600/15 via-cyan-500/10 to-blue-900/20 scale-100'
        }`}
      />

      {/* Grid Pattern Subtle Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0e224610_1px,transparent_1px),linear-gradient(to_bottom,#0e224610_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Cinematic Glass Card */}
        <div
          className={`relative rounded-3xl p-8 sm:p-14 transition-all duration-700 backdrop-blur-2xl overflow-hidden ${
            isActive
              ? 'bg-[#081329]/90 border border-amber-400/40 shadow-[0_0_80px_rgba(250,204,21,0.15),0_20px_60px_rgba(7,17,38,0.8)]'
              : 'bg-[#071124]/80 border border-cyan-500/20 hover:border-cyan-500/35 shadow-[0_20px_60px_rgba(3,8,20,0.6)]'
          }`}
        >
          {/* Top Status Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-blue-900/40">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  isActive
                    ? 'bg-amber-400 shadow-[0_0_12px_#facc15] animate-pulse'
                    : 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                }`}
              />
              <span className="text-xs font-mono tracking-widest uppercase font-semibold text-slate-300">
                {isActive ? 'FENNICY SYSTEM // ONLINE & ENERGIZED' : 'FENNICY SYSTEM // READY FOR ACTIVATION'}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-slate-400 hidden sm:inline">ARCHITECTURE // CORE V3</span>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider transition-colors duration-500 ${
                  isActive
                    ? 'bg-amber-400/10 text-amber-300 border border-amber-400/30'
                    : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                }`}
              >
                {isActive ? 'STATUS: ACTIVE' : 'STATUS: STANDBY'}
              </span>
            </div>
          </div>

          {/* Central Wordmark Display Area */}
          <div className="py-12 sm:py-16 text-center relative flex flex-col items-center justify-center">
            
            {/* Animated Golden Energy Wave (Appears when active) */}
            {isActive && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-3/4 h-24 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent blur-2xl animate-pulse" />
              </div>
            )}

            {/* Sub-label */}
            <p
              className={`text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-semibold mb-4 transition-colors duration-500 ${
                isActive ? 'text-amber-300/90' : 'text-cyan-400/80'
              }`}
            >
              AI SYSTEMS & AUTOMATION
            </p>

            {/* FENNICY WORDMARK */}
            <div className="relative inline-block select-none my-2">
              
              {/* Golden Bloom Backdrop for active state */}
              {isActive && (
                <div
                  className="absolute -inset-x-8 -inset-y-4 bg-gradient-to-r from-amber-500/0 via-amber-400/25 to-amber-500/0 blur-xl pointer-events-none transition-opacity duration-700"
                  style={{ opacity: isActive ? 1 : 0 }}
                />
              )}

              {/* Main FENNICY typography */}
              <h2
                className={`text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight transition-all duration-700 relative font-sans ${
                  isActive
                    ? 'text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF0] via-[#FFD84D] to-[#F59E0B] drop-shadow-[0_0_35px_rgba(250,204,21,0.55)]'
                    : 'text-transparent bg-clip-text bg-gradient-to-b from-slate-200 via-slate-300 to-slate-500/70 drop-shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                }`}
              >
                FENNICY
              </h2>

              {/* Light beam sweep animation across wordmark */}
              {(isAnimating || isActive) && (
                <div
                  className={`absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/40 to-transparent mix-blend-overlay ${
                    isAnimating ? 'animate-luminous-sweep' : ''
                  }`}
                />
              )}
            </div>

            {/* Supporting Tagline */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
              Intelligence, engineered to run.
            </p>

            {/* Action Button & Telemetry */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              
              {/* Interactive Activation Button */}
              <button
                type="button"
                onClick={handleToggle}
                className={`relative px-8 py-4 rounded-xl font-mono text-xs sm:text-sm font-bold tracking-wider uppercase flex items-center gap-3 transition-all duration-500 cursor-pointer select-none active:scale-95 group ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-[0_0_30px_rgba(250,204,21,0.4)] hover:brightness-110'
                    : 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white hover:from-[#2563EB] hover:to-[#38BDF8] shadow-[0_0_25px_rgba(37,99,235,0.35)]'
                }`}
                aria-pressed={isActive}
                aria-label={isActive ? 'Deactivate Fennicy System' : 'Activate Fennicy System'}
              >
                <Power
                  className={`w-4 h-4 transition-transform duration-500 ${
                    isActive ? 'rotate-180 text-slate-950' : 'group-hover:scale-110 text-cyan-300'
                  }`}
                />
                <span>{isActive ? 'SYSTEM ENERGIZED' : 'ACTIVATE FENNICY'}</span>
                <Zap
                  className={`w-4 h-4 ${
                    isActive ? 'text-slate-950 animate-bounce' : 'text-cyan-300 group-hover:translate-x-0.5 transition-transform'
                  }`}
                />
              </button>

              {/* Direct Link to Intake */}
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-blue-950/70 hover:bg-blue-900/80 border border-blue-700/50 hover:border-cyan-400/50 text-cyan-300 hover:text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2"
              >
                <span>Initiate Project Scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          {/* Bottom Telemetry & Features Grid */}
          <div className="pt-8 border-t border-blue-900/40 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            
            <div className="flex items-start gap-3 text-slate-300">
              <div className={`p-2 rounded-lg shrink-0 transition-colors ${isActive ? 'bg-amber-400/10 text-amber-300' : 'bg-blue-500/10 text-cyan-400'}`}>
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5 font-mono">Cognitive Logic</span>
                <span className="text-slate-400 text-[11px] leading-relaxed">Multi-model reasoning pipelines with deterministic safety guardrails.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-slate-300">
              <div className={`p-2 rounded-lg shrink-0 transition-colors ${isActive ? 'bg-amber-400/10 text-amber-300' : 'bg-blue-500/10 text-cyan-400'}`}>
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5 font-mono">Real-Time Execution</span>
                <span className="text-slate-400 text-[11px] leading-relaxed">Sub-second event orchestration across internal tools and cloud databases.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-slate-300">
              <div className={`p-2 rounded-lg shrink-0 transition-colors ${isActive ? 'bg-amber-400/10 text-amber-300' : 'bg-blue-500/10 text-cyan-400'}`}>
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5 font-mono">Sovereign Architecture</span>
                <span className="text-slate-400 text-[11px] leading-relaxed">100% private deployments with enterprise zero-data-egress compliance.</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Light Sweep Keyframe CSS */}
      <style>{`
        @keyframes luminous-sweep {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        .animate-luminous-sweep {
          animation: luminous-sweep 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </section>
  );
};
