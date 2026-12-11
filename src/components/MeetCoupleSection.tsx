import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FourPointStar, PinkLotus, SunburstDivider } from './Ornaments';

export const MeetCoupleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.7], [24, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white pt-4 sm:pt-8 pb-12 sm:pb-16 px-4 z-20"
    >

      <div className="relative max-w-[920px] mx-auto text-center">
        {/* Heading rising smoothly over marble floor */}
        <motion.div
          style={{ y: headingY, opacity: headingOpacity }}
          className="mb-8 sm:mb-10"
        >
          <p
            className="font-display text-[#844546] leading-tight"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}
          >
            Meet the
          </p>
          <h2
            className="font-display text-[#703134] tracking-[0.04em] uppercase leading-none mt-1"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
          >
            BRIDE &amp; GROOM
          </h2>
        </motion.div>

        {/* Ornate Scalloped Medallion Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-[660px] mx-auto px-8 sm:px-16 py-16 sm:py-20"
        >
          <svg
            viewBox="0 0 660 560"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none select-none drop-shadow-[0_10px_30px_rgba(140,115,82,0.08)]"
            aria-hidden="true"
          >
            <path
              d="M 330 8
                 C 372 8, 396 30, 412 50
                 C 448 44, 480 62, 492 94
                 C 530 98, 558 124, 560 158
                 C 596 172, 616 206, 608 242
                 C 634 268, 634 306, 608 332
                 C 616 368, 596 402, 560 416
                 C 558 450, 530 476, 492 480
                 C 480 512, 448 530, 412 524
                 C 396 544, 372 552, 330 552
                 C 288 552, 264 544, 248 524
                 C 212 530, 180 512, 168 480
                 C 130 476, 102 450, 100 416
                 C 64 402, 44 368, 52 332
                 C 26 306, 26 268, 52 242
                 C 44 206, 64 172, 100 158
                 C 102 124, 130 98, 168 94
                 C 180 62, 212 44, 248 50
                 C 264 30, 288 8, 330 8 Z"
              fill="#FFFFFF"
              stroke="#C9AF82"
              strokeWidth="1.8"
            />
            <path
              d="M 330 16
                 C 368 16, 390 36, 405 56
                 C 440 50, 470 67, 482 98
                 C 519 102, 546 127, 548 160
                 C 583 173, 602 206, 595 241
                 C 620 266, 620 308, 595 333
                 C 602 368, 583 401, 548 414
                 C 546 447, 519 472, 482 476
                 C 470 507, 440 524, 405 518
                 C 390 538, 368 544, 330 544
                 C 292 544, 270 538, 255 518
                 C 220 524, 190 507, 178 476
                 C 141 472, 114 447, 112 414
                 C 77 401, 58 368, 65 333
                 C 40 308, 40 266, 65 241
                 C 58 206, 77 173, 112 160
                 C 114 127, 141 102, 178 98
                 C 190 67, 220 50, 255 56
                 C 270 36, 292 16, 330 16 Z"
              fill="none"
              stroke="#E6D6BA"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <PinkLotus className="w-11 h-8 sm:w-14 sm:h-10 mb-3" />

            <div className="flex items-center justify-center w-40 sm:w-56 gap-2.5 mb-7 sm:mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c5ae8a]" />
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#C49A57" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c5ae8a]" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="font-sans text-[#635d59] text-[13.5px] sm:text-[16.5px] leading-[1.72] max-w-[420px] mx-auto font-normal"
            >
              From whispered campus coffee chats to dreaming under starry skies,
              our journey has felt like magic. Now, surrounded by our dearest
              families and friends, we&apos;re stepping into forever together.
              Come dance until midnight, laugh with your whole heart, and make
              these celebrations unforgettable with us!
            </motion.p>

            <SunburstDivider direction="down" className="max-w-[320px] mt-7 sm:mt-8" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
