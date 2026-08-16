import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import { Backdrop } from './hero19/Backdrop';
import { Orb } from './hero19/Orb';
import { RecommendationCard } from './hero19/RecommendationCard';
import { LogoMarquee } from './hero19/LogoMarquee';

interface Hero19Props {
  onBuildClick?: () => void;
}

const HAND_MASK =
  'linear-gradient(to bottom, transparent 0%, #000 8%, #000 88%, transparent 100%)';

export const Hero19: React.FC<Hero19Props> = ({ onBuildClick }) => {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-[#080a0f] pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Full-bleed Backdrop Light Rig from Originkit */}
      <Backdrop />

      {/* Overlay wash across the bottom to soften edge boundaries */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[38%] bg-gradient-to-b from-transparent via-[#080a0f]/40 to-[#080a0f] mix-blend-overlay"
      />

      {/* Stage Container */}
      <div className="relative mx-auto h-[874px] max-w-7xl overflow-hidden px-4 sm:px-6 md:h-[940px] xl:h-[860px] 2xl:max-w-[1700px]">
        {/* Left Side: Headline, Subtitle, Badges, CTAs, and Partner Logo Strip */}
        <div className="absolute top-[30px] left-1/2 z-20 flex w-full -translate-x-1/2 flex-col items-center gap-6 px-4 text-center md:top-[50px] md:gap-7 xl:top-auto xl:bottom-12 xl:left-8 xl:translate-x-0 xl:items-start xl:text-left xl:px-0">
          
          {/* Top Status Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/90 px-3.5 py-1.5 shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
            </span>
            <span className="font-mono text-xs font-medium text-cyan-300">
              AI Consultancy + AI Automation + Custom Systems
            </span>
          </div>

          {/* Display Headline */}
          <div className="flex flex-col items-center gap-3 text-white xl:max-w-[620px] xl:items-start">
            <h1 className="font-instrument-serif text-[46px] leading-[1.08] tracking-tight sm:text-[58px] md:text-[68px] xl:text-[76px] xl:leading-[1.05]">
              AI Systems That{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent italic font-normal">
                Actually Run
              </span>{' '}
              Your Business.
            </h1>

            <p className="max-w-[480px] font-sans text-[15px] leading-relaxed text-slate-300 md:max-w-[580px] md:text-[17px] xl:font-tight xl:leading-normal xl:text-slate-300/90">
              Fennicy designs, architects, and deploys sovereign AI workflows, multi-agent orchestrations, and high-performance neural automation platforms tailored for rapid business scaling.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-1 w-full max-w-md xl:max-w-none">
            <Link
              id="hero-19-primary-cta"
              to="/contact"
              className="group cursor-pointer relative inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 px-7 py-3.5 font-tight text-[16px] font-semibold text-white shadow-xl shadow-cyan-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-cyan-500/40 active:scale-[0.98]"
            >
              <span>Build With Fennicy</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              id="hero-19-secondary-cta"
              to="/services"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3.5 font-tight text-[16px] font-medium text-slate-200 transition-colors duration-200 hover:bg-slate-800 hover:text-white"
            >
              <span>Explore AI Systems</span>
            </Link>
          </div>

          {/* Value Badges */}
          <div className="hidden sm:grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-400 xl:max-w-[540px]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0 text-emerald-400" />
              <span>Enterprise Privacy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
              <span>Sovereign Cloud</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
              <span>Production-Ready AI</span>
            </div>
          </div>

          {/* Trusted Ecosystem Logo Marquee */}
          <div className="pt-2">
            <LogoMarquee />
          </div>
        </div>

        {/* Arcs Texture overlay */}
        <img
          aria-hidden
          src="/section-26/arcs-texture.png"
          alt=""
          className="pointer-events-none absolute inset-0 z-0 block size-full max-w-none object-cover mix-blend-screen opacity-75 xl:hidden"
        />

        {/* 3D Orb with Interactive ParticleSphere Physics */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <Orb />
        </div>

        {/* Hand Sculpture Artwork */}
        <img
          aria-hidden
          src="/section-26/hand.png"
          alt=""
          className="pointer-events-none absolute top-[calc(50%+220px)] left-[calc(50%-4px)] z-10 h-[380px] w-[690px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover md:top-[680px] md:left-1/2 md:h-[480px] md:w-[860px] xl:top-auto xl:bottom-0 xl:h-auto xl:w-[54vw] xl:min-w-[900px] xl:translate-y-0 xl:origin-bottom xl:scale-105 2xl:w-[850px] 2xl:min-w-0"
          style={{
            maskImage: HAND_MASK,
            WebkitMaskImage: HAND_MASK,
          }}
        />

        {/* Recommendation & Autonomous Blueprint Card */}
        <RecommendationCard />

        {/* Bottom Light Bloom */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-35px] left-[68px] z-0 h-[51px] w-[342px] blur-[18px] md:bottom-[-20px] md:left-[188px] xl:bottom-[-29px] xl:left-[calc(50%+120px)] xl:h-[99px] xl:w-[663px] xl:-translate-x-1/2 xl:blur-[35px]"
        >
          <div className="absolute inset-0 bg-[rgba(6,182,212,0.15)] backdrop-blur-[25px] xl:backdrop-blur-[50px]" />
        </div>

        {/* Warm/Cyan Haze */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-29px] left-[calc(50%+140px)] z-20 hidden h-[99px] w-[663px] -translate-x-1/2 blur-[35px] xl:block"
        >
          <div
            className="absolute inset-0 backdrop-blur-[53px]"
            style={{
              backgroundImage:
                'linear-gradient(178.5deg, rgba(6,182,212,0.12) 28%, rgba(14,165,233,0.15) 92%)',
            }}
          />
        </div>
      </div>
    </section>
  );
};
