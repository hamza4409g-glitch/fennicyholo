import React from 'react';
import { Cpu, Shield, Zap } from 'lucide-react';

const ITEMS = [
  { icon: Cpu, label: 'Multi-Agent Autonomous Sync' },
  { icon: Zap, label: 'Sub-40ms Neural Pipelines' },
  { icon: Shield, label: 'Sovereign Enterprise Security' },
];

const CARD_SHEEN =
  'radial-gradient(120% 100% at 0% 50%, rgba(6, 182, 212, 0.12) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, rgba(13, 18, 29, 0.85) 0%, rgba(8, 10, 15, 0.85) 100%)';

export const RecommendationCard: React.FC = () => (
  <div
    className="hidden xl:absolute xl:right-[93px] xl:bottom-[89px] xl:z-20 xl:flex xl:h-[225px] xl:w-[260px] xl:flex-col xl:items-start xl:justify-center xl:gap-3 xl:overflow-hidden xl:rounded-[20px] xl:border xl:border-solid xl:border-cyan-500/20 xl:p-5 xl:backdrop-blur-md"
    style={{ backgroundImage: CARD_SHEEN }}
  >
    {/* Decorative Hairlines matching Figma specification */}
    <span
      aria-hidden
      className="absolute top-[41px] left-[63px] block h-px w-[193px] bg-cyan-500/20"
    />
    <span
      aria-hidden
      className="absolute top-[41px] left-0 block h-px w-[19px] bg-cyan-500/20"
    />
    <span
      aria-hidden
      className="absolute top-[2px] left-[41px] block h-[17px] w-px bg-cyan-500/20"
    />

    {/* Icon Badge */}
    <div className="relative size-11 shrink-0">
      <div className="absolute inset-0 rounded-[40px] border border-solid border-cyan-500/30 backdrop-blur-[25px]" />
      <div className="absolute top-[5px] left-[5px] size-[34px] rounded-[20px] border border-solid border-cyan-400/20 bg-linear-to-b from-cyan-500/0 from-50% to-cyan-500/30 backdrop-blur-[25px]">
        <img
          src="/section-26/icon-star-fall.svg"
          alt=""
          className="absolute top-1/2 left-1/2 block size-[18px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </div>

    <div className="relative flex flex-col items-start gap-[14px]">
      <p className="font-tight text-[15px] leading-[1.1] font-semibold tracking-tight whitespace-nowrap text-white flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        AI System Blueprint
      </p>
      <ul className="flex flex-col items-start gap-2.5">
        {ITEMS.map((item) => {
          const IconComp = item.icon;
          return (
            <li key={item.label} className="flex items-center gap-2.5 text-slate-300">
              <div className="p-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <IconComp className="w-3 h-3" />
              </div>
              <span className="font-tight text-[13px] leading-[1.3] font-normal whitespace-nowrap text-slate-200">
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
);
