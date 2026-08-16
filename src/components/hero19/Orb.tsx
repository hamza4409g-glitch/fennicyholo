import React, { useEffect, useRef } from 'react';
import ParticleSphere from '../originkit/particle-sphere';
import { MaskGroup } from './MaskGroup';

const SPHERE_DIAMETER = 190;
const TABLET_SCALE = 1.42;
const SPHERE_DIAMETER_TABLET = SPHERE_DIAMETER * TABLET_SCALE;
const DESKTOP_SCALE = 275 / SPHERE_DIAMETER;
const SPHERE_DIAMETER_DESKTOP = SPHERE_DIAMETER * DESKTOP_SCALE;

const CURSOR_RADIUS = 75 * 1.6;
const MIN_HOLE = 0.01;

const CORE_FILL =
  'radial-gradient(circle at 50% 50%, #060913 0%, #060913 58%, rgba(6,9,19,0.9) 74%, rgba(6,9,19,0.55) 88%, rgba(6,9,19,0) 100%)';

const CORE_MASK =
  'radial-gradient(circle var(--hole-r, 0px) at var(--hole-x, 50%) var(--hole-y, 50%), transparent 0%, transparent 68%, rgba(0,0,0,0.55) 86%, #000 100%)';

export const Orb: React.FC = () => {
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const core = coreRef.current;
    if (!core) return;

    const pointer = { x: 0, y: 0, inside: false };
    const eased = { x: 0, y: 0, r: MIN_HOLE };
    let frame = 0;
    let seeded = false;

    const onMove = (event: PointerEvent) => {
      const box = core.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top - box.height / 2;
      const reach = box.width / 2 + CURSOR_RADIUS;
      pointer.inside = Math.hypot(x, y) < reach;
      pointer.x = x;
      pointer.y = y;

      if (!seeded && pointer.inside) {
        eased.x = x;
        eased.y = y;
        seeded = true;
      }
    };

    const tick = () => {
      const targetR = pointer.inside ? CURSOR_RADIUS : MIN_HOLE;
      eased.x += (pointer.x - eased.x) * 0.22;
      eased.y += (pointer.y - eased.y) * 0.22;
      eased.r += (targetR - eased.r) * 0.14;

      core.style.setProperty('--hole-x', `calc(50% + ${eased.x.toFixed(1)}px)`);
      core.style.setProperty('--hole-y', `calc(50% + ${eased.y.toFixed(1)}px)`);
      core.style.setProperty('--hole-r', `${eased.r.toFixed(1)}px`);

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="absolute top-[499px] left-1/2 flex h-[269.816px] w-[228.39px] -translate-x-1/2 justify-center md:top-[560px] md:h-[383.119px] md:w-[324.3px] xl:top-[178px] xl:h-[311px] xl:w-[340px] xl:translate-y-10"
    >
      {/* Centered concentric sphere container */}
      <div className="relative grid h-[197.32px] w-[215.853px] shrink-0 place-items-center md:h-[280.18px] md:w-[306.495px] xl:h-[311px] xl:w-[340px]">
        {/* Glow behind the sphere */}
        <div className="relative z-0 col-start-1 row-start-1 size-0 blur-md md:hidden">
          <MaskGroup size={SPHERE_DIAMETER} />
        </div>
        <div className="relative z-0 col-start-1 row-start-1 hidden size-0 blur-md md:block xl:hidden">
          <MaskGroup size={SPHERE_DIAMETER_TABLET} />
        </div>
        <div className="relative z-0 col-start-1 row-start-1 hidden size-0 -translate-y-8 blur-md xl:block">
          <MaskGroup size={SPHERE_DIAMETER_DESKTOP} />
        </div>

        {/* Dynamic Dark core dissolving under the cursor */}
        <div
          ref={coreRef}
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 size-47.5 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl md:size-67.5 xl:size-[310px]"
          style={{
            backgroundImage: CORE_FILL,
            maskImage: CORE_MASK,
            WebkitMaskImage: CORE_MASK,
          }}
        />

        {/* Live Interactive Particle Sphere with physics */}
        <div className="pointer-events-auto z-30 col-start-1 row-start-1 size-full">
          <ParticleSphere
            particlesCount={4500}
            particleScale={7.5}
            rotationDirection="clockwise"
            speed={18}
            scale={10}
            drag
            smoothing={7}
            dragSpeed={5}
            stopOnHover={false}
            cursorOn
            cursorRadiusUI={75}
            cursorStrengthUI={10}
            clickForce={5}
            sphereColor="#06b6d4"
          />
        </div>
      </div>
    </div>
  );
};
