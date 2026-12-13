import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from 'framer-motion';
import { X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface GalleryItem {
  src: string;
  alt: string;
  baseAngleDeg: number;
}

const GALLERY_ARC: GalleryItem[] = [
  { src: assetUrl('images/gallery-1.png'), alt: 'Misty golden sunrise over lush green valley', baseAngleDeg: -48 },
  { src: assetUrl('images/gallery-2.png'), alt: 'Mossy wooden footbridge in emerald forest canopy', baseAngleDeg: -24 },
  { src: assetUrl('images/gallery-3.png'), alt: 'Blooming pink lotus pond in golden morning ripples', baseAngleDeg: 0 },
  { src: assetUrl('images/gallery-4.png'), alt: 'Serene alpine mountain lake at golden dawn', baseAngleDeg: 24 },
  { src: assetUrl('images/gallery-5.png'), alt: 'Sunlit misty turquoise mountain cove reflection', baseAngleDeg: 48 },
];

const OrbitalCard: React.FC<{
  item: GalleryItem;
  idx: number;
  scrollProgress: MotionValue<number>;
  onClick: () => void;
}> = ({ item, idx, scrollProgress, onClick }) => {
  // True orbital circular arc parallax matching frames 570->606:
  // As user scrolls through the section, cards sweep clockwise along a circular arc around "Almost time to celebrate"
  const angleOffset = useTransform(scrollProgress, [0, 1], [-26, 26]);
  const x = useTransform(angleOffset, (delta) => {
    const rad = ((item.baseAngleDeg + delta) * Math.PI) / 180;
    return Math.sin(rad) * 235;
  });
  const y = useTransform(angleOffset, (delta) => {
    const rad = ((item.baseAngleDeg + delta) * Math.PI) / 180;
    return (1 - Math.cos(rad)) * 185;
  });
  const rotate = useTransform(angleOffset, (delta) => (item.baseAngleDeg + delta) * 0.45);
  const opacity = useTransform(angleOffset, (delta) => {
    const absDeg = Math.abs(item.baseAngleDeg + delta);
    return absDeg > 66 ? Math.max(0.25, 1 - (absDeg - 66) / 25) : 1;
  });

  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={{ x, y, rotate, opacity }}
      whileHover={{ scale: 1.14, zIndex: 30, transition: { duration: 0.2 } }}
      className="absolute top-2 left-1/2 -ml-9 sm:-ml-12 w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_10px_24px_rgba(70,56,42,0.18)] border-2 border-white/85 cursor-pointer focus:outline-none will-change-transform"
      aria-label={`View gallery photo ${idx + 1}: ${item.alt}`}
    >
      <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
    </motion.button>
  );
};

export const CelebrateGallerySection: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const arcRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: arcRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section className="relative w-full bg-white pt-2 pb-0 overflow-hidden">
      {/* Orbital Semi-Circular Gallery Arc rotating clockwise on scroll */}
      <div ref={arcRef} className="max-w-[960px] mx-auto px-4 pt-6 sm:pt-10 pb-14 sm:pb-20">
        <div className="relative h-[220px] sm:h-[275px] flex items-end justify-center">
          {/* Desktop & Tablet Orbital Arc */}
          <div className="hidden sm:block absolute inset-0 pointer-events-auto">
            {GALLERY_ARC.map((item, idx) => (
              <OrbitalCard
                key={item.src}
                item={item}
                idx={idx}
                scrollProgress={scrollYProgress}
                onClick={() => setSelected(item)}
              />
            ))}
          </div>

          {/* Mobile compact responsive arc */}
          <div className="sm:hidden flex items-center justify-center gap-2.5 absolute top-4 inset-x-0">
            {GALLERY_ARC.map((item, idx) => (
              <button
                type="button"
                key={item.src}
                onClick={() => setSelected(item)}
                style={{ transform: `rotate(${item.baseAngleDeg * 0.35}deg) translateY(${Math.abs(item.baseAngleDeg) * 0.45}px)` }}
                className="w-13 h-13 rounded-xl overflow-hidden shadow-md border border-white/85 cursor-pointer"
                aria-label={`View gallery photo ${idx + 1}: ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Centered Title nested directly beneath orbital arc */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.42 }}
            className="text-center relative z-10 pb-2"
          >
            <h2
              className="maroon-heading leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.2rem)' }}
            >
              Almost time
              <br />
              to celebrate
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Wide Couple Celebration Photo seamlessly framed into top of scalloped Venue architecture (frames 623->647) */}
      <div className="w-full max-w-[1220px] mx-auto px-3 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="relative rounded-t-2xl sm:rounded-t-3xl p-[3px] bg-gradient-to-b from-[#d8c196] via-[#e2cfa9] to-[#cfb689] shadow-[0_12px_36px_rgba(68,48,30,0.12)]"
        >
          <div className="relative w-full aspect-[16/9] max-h-[650px] overflow-hidden rounded-t-[13px] sm:rounded-t-[21px] rounded-b-[26px] sm:rounded-b-[42px] bg-[#161210]">
            <img
              src={assetUrl('images/couple-celebration.png')}
              alt="Akash and Drashti celebrating joyfully with raised hands amidst showering rose petals"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Delicate scalloped gold bottom corner spandrels matching frame 630/639 */}
          <div className="flex justify-between items-center px-3 sm:px-5 pt-2.5 pb-1 bg-white -mt-3 rounded-b-none border-t border-[#e5d5b5]/60">
            <svg viewBox="0 0 60 32" className="w-9 sm:w-12 h-auto text-[#dfc189]" fill="currentColor" aria-hidden="true">
              <path d="M2 2 C22 2, 34 10, 38 28 C20 26, 8 18, 2 2 Z" />
            </svg>
            <div className="h-px flex-1 mx-4 bg-gradient-to-r from-[#d8c196] via-transparent to-[#d8c196] opacity-70" />
            <svg viewBox="0 0 60 32" className="w-9 sm:w-12 h-auto text-[#dfc189] scale-x-[-1]" fill="currentColor" aria-hidden="true">
              <path d="M2 2 C22 2, 34 10, 38 28 C20 26, 8 18, 2 2 Z" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-[#faf7f2] p-3 rounded-2xl shadow-2xl border border-[#d6bd93]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#6b2d30] text-white flex items-center justify-center shadow-lg hover:bg-[#8a3c40] cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full aspect-square object-cover rounded-xl"
              />
              <p className="text-center font-serif text-[#5e4d46] text-base mt-2.5 mb-1">
                {selected.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
