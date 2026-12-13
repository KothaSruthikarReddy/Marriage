import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FourPointStar, GaneshaEmblem } from './Ornaments';
import { assetUrl } from '../utils/assetUrl';

type OpeningPhase = 'closed' | 'unsealing' | 'opening' | 'done';

interface RoyalOpeningOverlayProps {
  onStartOpen: () => void;
  onComplete: () => void;
}

const SPARK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/**
 * Single symmetrical Jharokha Palace Door leaf with carved Mughal arch molding,
 * translucent lattice jali highlights, and brushed brass door knocker.
 */
const PalaceDoorLeaf: React.FC<{
  side: 'left' | 'right';
  isOpening: boolean;
  prefersReducedMotion: boolean;
}> = ({ side, isOpening, prefersReducedMotion }) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ rotateY: 0, x: '0%', opacity: 1 }}
      animate={
        isOpening
          ? prefersReducedMotion
            ? { opacity: 0 }
            : {
                rotateY: isLeft ? -104 : 104,
                x: isLeft ? '-14%' : '14%',
                opacity: [1, 1, 0.92, 0],
              }
          : { rotateY: 0, x: '0%', opacity: 1 }
      }
      transition={{
        duration: prefersReducedMotion ? 0.5 : 1.45,
        ease: [0.32, 0.06, 0.22, 1],
        opacity: { duration: prefersReducedMotion ? 0.5 : 1.45, times: [0, 0.55, 0.85, 1] },
      }}
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
      className={`relative w-1/2 h-full overflow-hidden select-none shadow-[0_0_55px_rgba(48,22,16,0.45)] ${
        isLeft
          ? 'bg-gradient-to-br from-[#F2E4CE] via-[#E6D0B0] to-[#D4B78E] border-r border-[#8d612a]/70'
          : 'bg-gradient-to-bl from-[#F2E4CE] via-[#E6D0B0] to-[#D4B78E] border-l border-[#8d612a]/70'
      }`}
    >
      {/* Subtle vertical temple sandstone & gold patina lighting */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          isLeft
            ? 'bg-[radial-gradient(circle_at_88%_48%,rgba(255,248,234,0.68),transparent_62%)]'
            : 'bg-[radial-gradient(circle_at_12%_48%,rgba(255,248,234,0.68),transparent_62%)]'
        }`}
      />

      {/* Crimson & Antique-Gold Royal Jamb Strip along outer edge */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 w-2 sm:w-4 md:w-5 bg-gradient-to-b from-[#6e2428] via-[#833034] to-[#5e1c20] ${
          isLeft
            ? 'left-0 border-r-2 border-[#d4a55b]'
            : 'right-0 border-l-2 border-[#d4a55b]'
        }`}
      />

      {/* Top carved brass border matching Hero's filigree trim */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1.5 sm:top-2.5 h-5 sm:h-7 opacity-85 pointer-events-none"
        style={{
          backgroundImage: `url('${assetUrl('images/hero-top-border.png')}')`,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: isLeft ? 'top right' : 'top left',
          backgroundSize: 'auto 100%',
        }}
      />

      {/* Outer floral toran corner */}
      <img
        src={assetUrl('images/toran-corner.png')}
        alt=""
        aria-hidden="true"
        className={`absolute top-0 w-20 sm:w-40 md:w-52 h-auto pointer-events-none opacity-95 ${
          isLeft ? 'left-0' : 'right-0 scale-x-[-1]'
        }`}
      />

      {/* Carved Mughal Scalloped Arch & Jali Lattice Panel SVG */}
      <svg
        viewBox="0 0 400 900"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-full pointer-events-none ${isLeft ? '' : 'scale-x-[-1]'}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`goldBevel-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0CE87" />
            <stop offset="50%" stopColor="#BA873D" />
            <stop offset="100%" stopColor="#8B5E24" />
          </linearGradient>
          <linearGradient id={`panelInset-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DFC6A2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F9EEDB" stopOpacity="0.65" />
          </linearGradient>
          <pattern id={`jaliGrid-${side}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M14 2 L26 14 L14 26 L2 14 Z"
              fill="none"
              stroke="#B58746"
              strokeWidth="0.85"
              strokeOpacity="0.32"
            />
            <circle cx="14" cy="14" r="2.2" fill="#C99B52" fillOpacity="0.22" />
          </pattern>
        </defs>

        {/* Outer carved wooden/sandstone stile framing */}
        <rect
          x="36"
          y="46"
          width="342"
          height="808"
          rx="4"
          fill="none"
          stroke={`url(#goldBevel-${side})`}
          strokeWidth="2.5"
          opacity="0.7"
        />
        <rect
          x="48"
          y="58"
          width="318"
          height="784"
          rx="2"
          fill="none"
          stroke="#9A6D33"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />

        {/* Upper Scalloped Half-Arch (meets cleanly at center x=400 across both doors!) */}
        <path
          d="M 76 310
             L 76 190
             C 76 140, 120 124, 152 140
             C 168 102, 224 94, 258 118
             C 286 84, 344 82, 400 96
             L 400 310 Z"
          fill={`url(#panelInset-${side})`}
          stroke={`url(#goldBevel-${side})`}
          strokeWidth="2.4"
        />
        <path
          d="M 88 298 L 88 196 C 90 156, 128 142, 158 154 C 174 120, 224 114, 256 134 C 284 102, 340 100, 392 112 L 392 298 Z"
          fill={`url(#jaliGrid-${side})`}
          stroke="#B58542"
          strokeWidth="1"
          strokeOpacity="0.55"
        />

        {/* Central Lotus Rosette Panel */}
        <rect
          x="76"
          y="334"
          width="302"
          height="232"
          rx="4"
          fill={`url(#panelInset-${side})`}
          stroke={`url(#goldBevel-${side})`}
          strokeWidth="2"
        />
        <rect
          x="90"
          y="348"
          width="274"
          height="204"
          fill={`url(#jaliGrid-${side})`}
          stroke="#9A6D33"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />

        {/* Lower Carved Palace Panel */}
        <rect
          x="76"
          y="590"
          width="302"
          height="226"
          rx="4"
          fill={`url(#panelInset-${side})`}
          stroke={`url(#goldBevel-${side})`}
          strokeWidth="2"
        />
        <path
          d="M 96 610 L 358 610 L 358 796 L 96 796 Z"
          fill={`url(#jaliGrid-${side})`}
          stroke="#9A6D33"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        {/* Decorative Half-Lotus Corner Spandrels at bottom */}
        <circle cx="227" cy="703" r="46" fill="none" stroke={`url(#goldBevel-${side})`} strokeWidth="1.5" opacity="0.65" />
        <circle cx="227" cy="703" r="32" fill="none" stroke="#9A6D33" strokeWidth="1" opacity="0.55" />

        {/* Center-meeting vertical brass stile & carved beading (x=384..400) */}
        <rect x="384" y="0" width="16" height="900" fill={`url(#goldBevel-${side})`} opacity="0.28" />
        <line x1="384" y1="0" x2="384" y2="900" stroke="#B68540" strokeWidth="1.3" strokeOpacity="0.7" />

        {/* Brass Door Knocker Mount & Ring near center seam */}
        <g transform="translate(318, 468)">
          <circle cx="0" cy="0" r="14" fill={`url(#goldBevel-${side})`} stroke="#7D531E" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="6" fill="#7D531E" />
          <circle cx="0" cy="22" r="21" fill="none" stroke={`url(#goldBevel-${side})`} strokeWidth="4.5" />
          <circle cx="0" cy="22" r="21" fill="none" stroke="#FFF2D2" strokeWidth="1" strokeOpacity="0.55" />
        </g>
      </svg>

      {/* Dynamic shadow wash as the door rotates away from the viewer */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? 0.35 : 0 }}
        transition={{ duration: 1.1 }}
        className="absolute inset-0 bg-gradient-to-b from-[#2f1610]/40 via-[#3b1c14]/25 to-[#2f1610]/45 pointer-events-none"
      />
    </motion.div>
  );
};

export const RoyalOpeningOverlay: React.FC<RoyalOpeningOverlayProps> = ({
  onStartOpen,
  onComplete,
}) => {
  const [phase, setPhase] = useState<OpeningPhase>('closed');
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Lock page scroll smoothly while gates are closed so hero panorama begins from scrollY=0
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    if (phase === 'closed' || phase === 'unsealing') {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('unsealing');

    // Brief wax-seal pulse & spark release, then swing open palace doors + trigger Hero reveal
    const swingDelay = prefersReducedMotion ? 120 : 320;
    const finishDelay = prefersReducedMotion ? 650 : 1750;

    window.setTimeout(() => {
      setPhase('opening');
      onStartOpen();
    }, swingDelay);

    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, finishDelay);
  };

  if (phase === 'done') return null;

  const isUnsealing = phase === 'unsealing' || phase === 'opening';
  const isOpening = phase === 'opening';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Royal Wedding Invitation Opening"
      className="fixed inset-0 z-[65] overflow-hidden"
      style={{
        perspective: '1800px',
        pointerEvents: isOpening ? 'none' : 'auto',
      }}
    >
      {/* Radiant golden morning mist beam widening through the parting doorway */}
      <AnimatePresence>
        {isUnsealing && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.08 }}
            animate={{ opacity: isOpening ? [0.85, 0.45, 0] : 0.75, scaleX: isOpening ? 2.4 : 0.2 }}
            transition={{ duration: isOpening ? 1.25 : 0.35, ease: 'easeOut' }}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[55vw] pointer-events-none z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,244,214,0.88)_0%,rgba(247,214,154,0.36)_45%,transparent_75%)]"
          />
        )}
      </AnimatePresence>

      {/* Twin 3D Carved Sandstone & Gold Palace Doors */}
      <div
        className="relative w-full h-full flex"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <PalaceDoorLeaf
          side="left"
          isOpening={isOpening}
          prefersReducedMotion={prefersReducedMotion}
        />
        <PalaceDoorLeaf
          side="right"
          isOpening={isOpening}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      {/* Central Royal Crest & Interactive Gold-Stamped Crimson Wax Seal */}
      <AnimatePresence>
        {phase !== 'opening' && (
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 pointer-events-none"
          >
            {/* Subtle luminous cream plaque backdrop behind seal calligraphy for instant contrast */}
            <div className="relative flex flex-col items-center text-center max-w-[360px] sm:max-w-[440px] px-7 py-8 sm:px-10 sm:py-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(250,242,229,0.92)_0%,rgba(246,233,213,0.72)_56%,transparent_78%)]">
              {/* Auspicious Sanskrit Invocation */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-['Noto_Serif_Devanagari',serif] text-xs sm:text-sm tracking-[0.14em] text-[#84572c] mb-1.5"
              >
                ॥ श्री गणेशाय नमः ॥
              </motion.p>

              {/* Micro Star Ornament */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="flex items-center gap-2.5 text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#7f5433] mb-3"
              >
                <span className="w-7 h-px bg-gradient-to-r from-transparent to-[#c59a54]" />
                <FourPointStar className="w-3 h-3" color="#C59A54" />
                <span>Shubh Vivah</span>
                <FourPointStar className="w-3 h-3" color="#C59A54" />
                <span className="w-7 h-px bg-gradient-to-l from-transparent to-[#c59a54]" />
              </motion.div>

              {/* Royal Couple Names */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.22 }}
                className="font-['Bodoni_Moda',Georgia,serif] text-2xl sm:text-3xl md:text-4xl tracking-[0.06em] text-[#6b2d30] font-normal uppercase"
              >
                Akash <span className="font-['Alex_Brush',cursive] lowercase text-3xl sm:text-4xl text-[#b67d39] mx-0.5">&amp;</span> Drashti
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.3 }}
                className="font-['Cormorant_Garamond',serif] italic text-sm sm:text-base text-[#684737] mt-1 mb-6"
              >
                December 12, 2026 &bull; Udaipur
              </motion.p>

              {/* Interactive Wax Seal Trigger */}
              <div className="relative flex flex-col items-center pointer-events-auto">
                {/* Pulsing ambient golden aura rings */}
                {!isUnsealing && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#d6ab62]/65 pointer-events-none"
                  />
                )}

                {/* Radiant radial gold burst sparkles when tapped */}
                <AnimatePresence>
                  {isUnsealing &&
                    SPARK_ANGLES.map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <motion.span
                          key={deg}
                          aria-hidden="true"
                          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                          animate={{
                            x: Math.cos(rad) * 86,
                            y: Math.sin(rad) * 86,
                            scale: [0.8, 1.3, 0],
                            opacity: [1, 0.9, 0],
                          }}
                          transition={{ duration: 0.55, ease: 'easeOut' }}
                          className="absolute top-1/2 left-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-gradient-to-br from-[#fff5cf] to-[#d49a40] shadow-[0_0_8px_rgba(244,200,115,0.9)] pointer-events-none"
                        />
                      );
                    })}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Tap royal wax seal to open wedding invitation"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  animate={
                    isUnsealing
                      ? { scale: [1, 1.15, 0.85], opacity: [1, 1, 0], rotate: [0, -6, 6] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89b54] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f1e3d0]"
                >
                  {/* Scalloped irregular crimson wax rim SVG */}
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full drop-shadow-[0_10px_22px_rgba(68,18,21,0.45)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="waxCrimson" cx="38%" cy="32%" r="72%">
                        <stop offset="0%" stopColor="#A9343B" />
                        <stop offset="52%" stopColor="#7C1F26" />
                        <stop offset="100%" stopColor="#4D1014" />
                      </radialGradient>
                      <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FCE7AC" />
                        <stop offset="45%" stopColor="#D8A653" />
                        <stop offset="100%" stopColor="#9B6B29" />
                      </linearGradient>
                    </defs>

                    {/* Organic stamped crimson wax silhouette */}
                    <path
                      d="M60 5 C70 4, 78 9, 86 12 C95 16, 102 22, 107 31 C112 39, 115 48, 114 58
                         C115 68, 111 77, 107 86 C102 95, 94 103, 85 107 C76 112, 68 115, 58 114
                         C48 115, 39 112, 31 107 C22 101, 16 94, 11 85 C6 76, 5 67, 6 58
                         C5 48, 9 39, 13 31 C18 22, 26 16, 35 12 C43 8, 51 6, 60 5 Z"
                      fill="url(#waxCrimson)"
                      stroke="#3D0B0F"
                      strokeWidth="1.5"
                    />
                    {/* Embossed inner wax lip */}
                    <circle cx="60" cy="60" r="42" fill="none" stroke="#C55D63" strokeWidth="1.3" opacity="0.45" />
                    <circle cx="60" cy="60" r="39" fill="none" stroke="url(#sealGold)" strokeWidth="2.2" />
                    <circle cx="60" cy="60" r="34" fill="none" stroke="url(#sealGold)" strokeWidth="0.9" strokeDasharray="3 2.5" opacity="0.85" />
                  </svg>

                  {/* Embossed Gold Ganesha / Crest Centerpiece */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-11 h-12 sm:w-12 sm:h-13 flex items-center justify-center rounded-full bg-gradient-to-br from-[#F7E0A3]/15 to-transparent">
                      <GaneshaEmblem className="w-10 h-11 sm:w-11 sm:h-12 drop-shadow-[0_1px_2px_rgba(45,8,10,0.85)] [&_path]:!stroke-[#F6D58E]" />
                    </div>
                  </div>
                </motion.button>

                {/* Crisp Invitation Call-to-Action Pill */}
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 px-5 py-2 rounded-full border border-[#c89a52]/70 bg-[#FAF2E6]/92 shadow-[0_6px_18px_rgba(92,52,24,0.14)] text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium text-[#6b2d30] hover:bg-[#fffaf2] transition-colors cursor-pointer"
                >
                  Tap to Open Invitation
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
