import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GaneshaEmblem } from './Ornaments';
import { assetUrl } from '../utils/assetUrl';

export const InvitationSection: React.FC = () => {
  const bridgeWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bridgeWrapRef,
    offset: ['start end', 'end start'],
  });

  // Subtle upward scroll parallax on "On the following events" behind the peacock bridge
  const eventsLabelY = useTransform(scrollYProgress, [0, 0.6], [28, -24]);

  return (
    <section className="relative w-full bg-[#F1E3D0] overflow-visible -mt-8 sm:-mt-12 z-10">
      {/* Section 3: Scalloped Mughal Arch Frame & Sacred Invitation flowing directly on #F1E3D0 */}
      <div className="relative z-0 w-full pt-8 sm:pt-12 pb-6 sm:pb-8 px-4 bg-[#F1E3D0]">
        {/* Ornate Mughal floral scrollwork border overlays delicately set against #faf7f2 */}
        <svg
          viewBox="0 0 220 760"
          preserveAspectRatio="none"
          className="hidden md:block absolute inset-y-0 left-0 w-[18%] h-full pointer-events-none opacity-30"
          aria-hidden="true"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`translate(95, ${65 + i * 90})`} stroke="#b3843c" fill="none" strokeWidth="1.3">
              <path d="M0 -34 C22 -24, 30 0, 0 34 C-30 0, -22 -24, 0 -34 Z" />
              <path d="M0 -20 C14 -12, 18 0, 0 20 C-18 0, -14 -12, 0 -20 Z" />
              <circle cx="0" cy="0" r="4" fill="#c69648" opacity="0.4" />
              <path d="M-36 -18 C-24 -28, -12 -14, -22 -4 M36 -18 C24 -28, 12 -14, 22 -4" />
            </g>
          ))}
        </svg>
        <svg
          viewBox="0 0 220 760"
          preserveAspectRatio="none"
          className="hidden md:block absolute inset-y-0 right-0 w-[18%] h-full pointer-events-none opacity-30 scale-x-[-1]"
          aria-hidden="true"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`translate(95, ${65 + i * 90})`} stroke="#b3843c" fill="none" strokeWidth="1.3">
              <path d="M0 -34 C22 -24, 30 0, 0 34 C-30 0, -22 -24, 0 -34 Z" />
              <path d="M0 -20 C14 -12, 18 0, 0 20 C-18 0, -14 -12, 0 -20 Z" />
              <circle cx="0" cy="0" r="4" fill="#c69648" opacity="0.4" />
              <path d="M-36 -18 C-24 -28, -12 -14, -22 -4 M36 -18 C24 -28, 12 -14, 22 -4" />
            </g>
          ))}
        </svg>

        {/* Centered Full-Span Mughal Scalloped Arch Card */}
        <div className="relative max-w-[1040px] mx-auto">
          <svg
            viewBox="0 0 1040 780"
            preserveAspectRatio="none"
            className="w-full h-full absolute inset-0 pointer-events-none select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="archInteriorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FAF8F4" />
                <stop offset="68%" stopColor="#F6EFE3" />
                <stop offset="100%" stopColor="#F1E3D0" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Main Scalloped Arch Interior fading seamlessly into #F1E3D0 at base */}
            <path
              d="M 520 12
                 C 545 34, 582 47, 622 41
                 C 638 71, 676 89, 716 83
                 C 735 115, 780 132, 826 126
                 C 848 166, 898 190, 950 194
                 L 950 778
                 L 90 778
                 L 90 194
                 C 142 190, 192 166, 214 126
                 C 260 132, 305 115, 324 83
                 C 364 89, 402 71, 418 41
                 C 458 47, 495 34, 520 12 Z"
              fill="url(#archInteriorGrad)"
            />
            {/* Arch Outline Stroke (open at bottom so it flows into peacock garden) */}
            <path
              d="M 90 778
                 L 90 194
                 C 142 190, 192 166, 214 126
                 C 260 132, 305 115, 324 83
                 C 364 89, 402 71, 418 41
                 C 458 47, 495 34, 520 12
                 C 545 34, 582 47, 622 41
                 C 638 71, 676 89, 716 83
                 C 735 115, 780 132, 826 126
                 C 848 166, 898 190, 950 194
                 L 950 778"
              fill="none"
              stroke="#cfa055"
              strokeWidth="2.8"
            />
            {/* Parallel Fine Outer Gold Arch Border */}
            <path
              d="M 520 2
                 C 547 24, 586 38, 628 31
                 C 645 62, 685 80, 726 74
                 C 747 106, 794 123, 842 117
                 C 865 158, 916 182, 968 186
                 L 968 778
                 M 72 778
                 L 72 186
                 C 124 182, 175 158, 198 117
                 C 246 123, 293 106, 314 74
                 C 355 80, 395 62, 412 31
                 C 454 38, 493 24, 520 2"
              fill="none"
              stroke="#e0c185"
              strokeWidth="1.5"
            />
          </svg>

          {/* Arch Inner Sacred Content */}
          <div className="relative z-10 pt-20 sm:pt-28 pb-12 px-8 sm:px-20 text-center flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42 }}
            >
              <GaneshaEmblem className="w-12 h-14 sm:w-16 sm:h-18 mx-auto mb-3" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42, delay: 0.05 }}
              className="font-devanagari text-[#78655e] text-[12px] sm:text-[14px] leading-relaxed tracking-wide mb-8 sm:mb-10"
            >
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
              <br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
            </motion.p>

            {/* Groom's Parents */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42, delay: 0.08 }}
              className="mb-7 sm:mb-9"
            >
              <p className="font-sans font-semibold text-[#995958] text-lg sm:text-[23px] tracking-[-0.01em]">
                Shri. Rajmani Pathak &amp; Smt. Ambika Pathak
              </p>
              <p className="font-serif text-[#746b66] text-[15px] sm:text-[18px] leading-snug mt-2 max-w-md mx-auto">
                Cordially invite you to bless the sacred union of
                <br className="hidden sm:inline" /> our beloved son
              </p>
            </motion.div>

            {/* Couple Names */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex flex-col items-center my-2 sm:my-4"
            >
              <h3
                className="font-display couple-name-gradient leading-[0.95] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(3.2rem, 6.5vw, 5.2rem)' }}
              >
                Akash
              </h3>
              <span
                className="font-script text-[#996861] my-0.5 sm:my-1"
                style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)' }}
              >
                and
              </span>
              <h3
                className="font-display couple-name-gradient leading-[0.95] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(3.2rem, 6.5vw, 5.2rem)' }}
              >
                Drashti
              </h3>
            </motion.div>

            {/* Bride's Parents (distinct authentic names) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42, delay: 0.12 }}
              className="mt-6 sm:mt-8 mb-6 sm:mb-8"
            >
              <p className="font-serif text-[#746b66] text-[14px] sm:text-[16px] mb-1">
                Beloved Daughter of
              </p>
              <p className="font-sans font-semibold text-[#995958] text-lg sm:text-[23px] tracking-[-0.01em]">
                Shri. Virendra Kulkarni &amp; Smt. Sunita Kulkarni
              </p>
            </motion.div>

            {/* Parallax Events Label nested inside the transparent sky opening above the Peacock Bridge */}
            <motion.div
              style={{ y: eventsLabelY }}
              className="flex flex-col items-center mt-2 mb-16 sm:mb-24 relative z-20"
            >
              <p className="font-serif text-[#6e635e] text-[16px] sm:text-[18px] mb-3">
                Join us for the joyous celebrations
              </p>
              <div className="w-px h-10 bg-gradient-to-b from-[#b4966b] to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section 4: Background-Removed Peacock Garden Bridge overlapping up into the Invitation Arch (matches frames 359..383) */}
      <div ref={bridgeWrapRef} className="relative z-10 w-full -mt-28 sm:-mt-44 md:-mt-56 pointer-events-none">
        <img
          src={assetUrl('images/peacock-garden-bridge.png')}
          alt="Symmetrical sandstone chhatris and arched lattice bridge with two royal peacocks overlooking lush botanical gardens"
          className="w-full h-auto block object-cover select-none"
        />
      </div>
    </section>
  );
};
