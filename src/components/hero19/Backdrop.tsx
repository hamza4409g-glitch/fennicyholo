import React from 'react';

/** Fades the lamp export out before its bottom edge. */
const LAMP_MASK =
  'linear-gradient(to bottom, #000 0%, #000 55%, rgba(0,0,0,0.6) 78%, transparent 100%)';

export const Backdrop: React.FC = () => (
  <>
    {/* Mobile shapes */}
    <img
      aria-hidden
      src="/section-26/bg-shapes.png"
      alt=""
      className="pointer-events-none absolute top-0 left-0 z-0 block h-115 w-full max-w-none mix-blend-screen md:hidden"
    />
    
    {/* Tablet / iPad grain */}
    <img
      aria-hidden
      src="/section-26/ipad-texture.png"
      alt=""
      className="pointer-events-none absolute inset-0 z-0 hidden size-full max-w-none object-cover opacity-70 mix-blend-screen md:block xl:hidden"
    />
    
    {/* Tablet shapes */}
    <img
      aria-hidden
      src="/section-26/bg-shapes-tablet.png"
      alt=""
      className="pointer-events-none absolute top-0 left-0 z-0 hidden h-[710px] w-full max-w-none mix-blend-screen md:block xl:hidden"
    />
    
    {/* Desktop: ceiling lamp, arcs, and grain texture */}
    <img
      aria-hidden
      src="/section-26/bg-shapes-desktop.png"
      alt=""
      className="pointer-events-none absolute top-0 left-0 z-0 hidden h-[731.5px] w-full max-w-none object-cover object-top mix-blend-screen xl:block"
      style={{
        maskImage: LAMP_MASK,
        WebkitMaskImage: LAMP_MASK,
      }}
    />
    <img
      aria-hidden
      src="/section-26/arcs-desktop.png"
      alt=""
      className="pointer-events-none absolute inset-0 z-0 hidden size-full max-w-none object-cover object-top mix-blend-screen xl:block 2xl:h-270"
    />
    <img
      aria-hidden
      src="/section-26/texture-desktop.png"
      alt=""
      className="pointer-events-none absolute inset-0 z-0 hidden size-full max-w-none object-cover object-top mix-blend-screen xl:block 2xl:h-270"
    />
  </>
);
