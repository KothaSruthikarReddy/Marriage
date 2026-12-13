import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BrassBell } from './Ornaments';
import { assetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  opened?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ opened = true }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [panDistance, setPanDistance] = useState<number>(380);

  // Compute exact pixel overflow of the unified temple panorama so scroll progress 0->1
  // pans cleanly from top sky flush to bottom walkway flush on every viewport size
  useEffect(() => {
    const measure = () => {
      if (!stickyRef.current || !imgRef.current) return;
      const vh = stickyRef.current.clientHeight;
      const ih = imgRef.current.clientHeight;
      setPanDistance(Math.max(200, ih - vh));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stickyRef.current) ro.observe(stickyRef.current);
    if (imgRef.current) ro.observe(imgRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // 1. Unified single-temple panorama glides upward cleanly to reveal stairs, couple, urns & marble aisle
  const templeY = useTransform(scrollYProgress, [0, 1], [0, -panDistance]);

  // 2. Couple title drifts slower (0.35x parallax) behind the rising temple spire and fades smoothly out
  const titleY = useTransform(scrollYProgress, [0, 0.55], [0, -90]);
  const titleOpacity = useTransform(scrollYProgress, [0.14, 0.48], [1, 0]);

  // 3. Corner floral torans & 6 swaying brass bells lift up and fade out cleanly as temple rises
  const cornerY = useTransform(scrollYProgress, [0, 0.36], [0, -145]);
  const cornerOpacity = useTransform(scrollYProgress, [0.05, 0.36], [1, 0]);

  // 4. Foreground spire mask only needed during initial entrance + first moments of scroll
  const fgSpireOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section ref={sectionRef} className="relative w-full h-[200vh] bg-[#F1E3D0]">
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden bg-[#F1E3D0]">
        {/* Layer 0: Single Unified Seamless Ram Mandir + Courtyard + Couple Panorama (RGBA PNG) */}
        <motion.div
          style={{ y: templeY }}
          className="absolute inset-x-0 top-0 w-full will-change-transform"
        >
          <img
            ref={imgRef}
            src={assetUrl('images/hero-temple-unified.png')}
            alt="Golden sandstone temple rising under misty sky with Akash and Drashti walking hand-in-hand up the white marble pathway"
            onLoad={() => {
              if (stickyRef.current && imgRef.current) {
                setPanDistance(Math.max(200, imgRef.current.clientHeight - stickyRef.current.clientHeight));
              }
            }}
            className="w-full h-auto min-h-[175vh] object-cover object-top block select-none pointer-events-none"
          />
        </motion.div>

        {/* Layer 10: Uploaded Gold & Crimson Akash weds Drashti Emblem rising from behind temple spire */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 flex flex-col items-center justify-start pt-[11.5vh] sm:pt-[6.5vh] px-4 pointer-events-none select-none"
        >
          <motion.div
            initial={{ y: 185, opacity: 0, scale: 0.84, rotate: -18 }}
            animate={
              opened
                ? { y: 0, opacity: 1, scale: 1, rotate: 0 }
                : { y: 185, opacity: 0, scale: 0.84, rotate: -18 }
            }
            transition={{
              duration: 1.35,
              delay: opened ? 0.3 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center"
          >
            <img
              src={assetUrl('images/hero-title-emblem.png')}
              alt="Akash weds Drashti"
              className="w-[195px] sm:w-[290px] md:w-[335px] lg:w-[375px] h-auto block drop-shadow-[0_4px_18px_rgba(255,250,242,0.7)]"
            />
          </motion.div>
        </motion.div>

        {/* Layer 20: Pixel-locked upper-spire cutout so Akash weds Drashti rises from behind spire without ever clipping couple */}
        <motion.div
          style={{ y: templeY, opacity: fgSpireOpacity }}
          className="absolute inset-x-0 top-0 z-20 w-full pointer-events-none select-none will-change-transform"
        >
          <img
            src={assetUrl('images/hero-temple-fg.png')}
            alt=""
            aria-hidden="true"
            className="w-full h-auto min-h-[175vh] object-cover object-top block"
          />
        </motion.div>

        {/* Layer 25: 6 Swaying Brass Temple Bells (with solid gold chains + marigold garlands) */}
        <motion.div
          style={{ y: cornerY, opacity: cornerOpacity }}
          className="absolute inset-x-0 top-0 z-25 pointer-events-none flex justify-between"
        >
          {/* Left 3 bells */}
          <div className="flex items-start">
            <motion.div
              initial={{ y: -230, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -230, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.2 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="ml-3 sm:ml-7 md:ml-11"
            >
              <div className="bell-sway-a">
                <BrassBell length={205} size={34} className="w-8 sm:w-10 h-auto" />
              </div>
            </motion.div>
            <motion.div
              initial={{ y: -200, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -200, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.35 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="ml-2 sm:ml-5 md:ml-8"
            >
              <div className="bell-sway-b">
                <BrassBell length={158} size={31} className="w-7 sm:w-9 h-auto" />
              </div>
            </motion.div>
            <motion.div
              initial={{ y: -180, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -180, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.5 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="ml-2 sm:ml-6 md:ml-11 hidden sm:block"
            >
              <div className="bell-sway-c">
                <BrassBell length={128} size={31} withMarigold className="w-8 sm:w-9 h-auto" />
              </div>
            </motion.div>
          </div>

          {/* Right 3 bells (symmetrical) */}
          <div className="flex items-start flex-row-reverse">
            <motion.div
              initial={{ y: -230, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -230, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.2 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="mr-3 sm:mr-7 md:mr-11"
            >
              <div className="bell-sway-b">
                <BrassBell length={205} size={34} className="w-8 sm:w-10 h-auto" />
              </div>
            </motion.div>
            <motion.div
              initial={{ y: -200, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -200, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.35 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="mr-2 sm:mr-5 md:mr-8"
            >
              <div className="bell-sway-a">
                <BrassBell length={158} size={31} className="w-7 sm:w-9 h-auto" />
              </div>
            </motion.div>
            <motion.div
              initial={{ y: -180, opacity: 0 }}
              animate={opened ? { y: 0, opacity: 1 } : { y: -180, opacity: 0 }}
              transition={{ duration: 1.0, delay: opened ? 0.5 : 0, type: 'spring', stiffness: 75, damping: 14 }}
              className="mr-2 sm:mr-6 md:mr-11 hidden sm:block"
            >
              <div className="bell-sway-c">
                <BrassBell length={128} size={31} withMarigold className="w-8 sm:w-9 h-auto" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 30: Symmetrical Top-Left & Top-Right Floral Toran Arches + Seamless Gold Filigree Top Border */}
        <motion.div
          style={{ y: cornerY, opacity: cornerOpacity }}
          className="absolute inset-x-0 top-0 z-30 pointer-events-none select-none flex justify-between items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            aria-hidden="true"
            className="absolute inset-x-10 sm:inset-x-24 md:inset-x-32 lg:inset-x-36 top-1.5 sm:top-2.5 h-6 sm:h-8 md:h-9 z-0"
            style={{
              backgroundImage: `url('${assetUrl('images/hero-top-border.png')}')`,
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'top center',
              backgroundSize: 'auto 100%',
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative z-10 w-24 sm:w-52 md:w-64 lg:w-72"
          >
            <img src={assetUrl('images/toran-corner.png')} alt="" aria-hidden="true" className="w-full h-auto block" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative z-10 w-24 sm:w-52 md:w-64 lg:w-72"
          >
            <img
              src={assetUrl('images/toran-corner.png')}
              alt=""
              aria-hidden="true"
              className="w-full h-auto block scale-x-[-1]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
