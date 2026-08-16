import React from 'react';

const EDGE_MASK =
  'linear-gradient(to right, transparent 0, #000 12%, #000 88%, transparent 100%)';

export const LogoMarquee: React.FC = () => (
  <div
    className="relative h-[62.075px] w-full max-w-[572px] overflow-hidden xl:h-[74.09px] xl:max-w-[683px]"
    style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
  >
    <div className="flex w-max animate-logo-marquee items-center will-change-transform">
      {[0, 1].map((copy) => (
        <img
          key={copy}
          src="/section-26/logo-strip-marquee.svg"
          alt="Trusted enterprise and AI tech partners"
          aria-hidden={copy === 1}
          className="block h-[62.075px] w-[954.297px] max-w-none shrink-0 opacity-70 xl:h-[74.09px] xl:w-[1139px]"
        />
      ))}
    </div>
  </div>
);
