import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { StarDivider, SunburstDivider } from './Ornaments';
import { assetUrl } from '../utils/assetUrl';

// Live upcoming Shaadi date matching timeline cards (Saturday, 12th Dec 2026)
const WEDDING_TARGET_MS = new Date('2026-12-12T19:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

const THINGS_TO_KNOW = [
  {
    title: 'Hashtag',
    desc: 'Capture every candid smile and tag your memories with #AkashKiDrashti.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        <rect x="9" y="9" width="30" height="30" rx="8" stroke="#756157" strokeWidth="2.8" />
        <circle cx="24" cy="24" r="6.8" stroke="#756157" strokeWidth="2.8" />
        <circle cx="32.5" cy="15.5" r="1.9" fill="#756157" />
      </svg>
    ),
  },
  {
    title: 'Weather',
    desc: 'Pleasant sunlit afternoons around 25°C with a cool 16°C evening breeze.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        {/* Bright Sun + Soft Breeze Cloud (matches sunny weather text cleanly) */}
        <circle cx="19" cy="19" r="6.2" stroke="#756157" strokeWidth="2.3" fill="#ffffff" />
        <path
          d="M19 9.5 V11.5 M19 26.5 V28.5 M9.5 19 H11.5 M26.5 19 H28.5 M12.3 12.3 L13.8 13.8 M24.2 13.8 L25.7 12.3 M12.3 25.7 L13.8 24.2"
          stroke="#756157"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M19 33 H34.5 C37.8 33 40 30.5 40 27.6 C40 24.8 37.8 22.5 34.9 22.5 C34.1 19.3 31.3 17 27.8 17 C23.9 17 20.7 20 20.7 23.8 C18.1 24.2 16.3 26.3 16.3 28.8 C16.3 31.2 17.6 33 19 33 Z"
          fill="#ffffff"
          stroke="#756157"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Staff',
    desc: 'Dedicated hospitality concierges will guide you across all celebration venues.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        <path d="M16 14 C16 10, 32 10, 32 14 L30 18 H18 Z" fill="#8B6644" />
        <rect x="22" y="13" width="4" height="2" rx="1" fill="#F3DFB8" />
        <circle cx="24" cy="21.5" r="5.2" stroke="#756157" strokeWidth="2.4" fill="#faf8f4" />
        <path d="M12 37 C12 30.5, 17 28, 24 28 C31 28, 36 30.5, 36 37 Z" fill="#8B6644" />
        <path d="M21.5 28.5 L24 32.5 L26.5 28.5" stroke="#faf8f4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="28" y="32.5" width="3.5" height="2" rx="0.5" fill="#F3DFB8" />
      </svg>
    ),
  },
  {
    title: 'Parking',
    desc: 'Complimentary valet parking will be available for all guests at the main gate.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        <rect x="11" y="10" width="21" height="22" rx="3.5" fill="#7D5D41" />
        <text x="16.5" y="27" fill="#FAF8F4" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="16">
          P
        </text>
        <path
          d="M22 31 L24 26 H34 L36 31 H37.5 C38.5 31 39 31.8 39 32.8 V36.5 H36.5 V38 H34 V36.5 H24 V38 H21.5 V36.5 H19 V32.8 C19 31.8 19.5 31 20.5 31 Z"
          fill="#FAF8F4"
          stroke="#7D5D41"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="33.5" r="1.2" fill="#7D5D41" />
        <circle cx="35" cy="33.5" r="1.2" fill="#7D5D41" />
      </svg>
    ),
  },
];

export const FooterSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const footerWrapRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerWrapRef,
    offset: ['start end', 'end end'],
  });

  // Parallax matching frames 740->775: countdown drifts slightly slower while unified elephant pond & bougainvillea rise smoothly
  const countdownY = useTransform(scrollYProgress, [0, 1], [24, -10]);
  const pondY = useTransform(scrollYProgress, [0, 1], [32, 0]);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full bg-white overflow-hidden">
      {/* Section 10: Things to Know */}
      <section className="relative max-w-[1040px] mx-auto px-4 sm:px-6 pt-6 pb-8 text-center">
        <SunburstDivider direction="up" className="max-w-[340px] mb-5" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.42 }}
        >
          <h2
            className="maroon-heading mb-2.5"
            style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.3rem)' }}
          >
            Things to know
          </h2>
          <p className="font-sans text-[#7a736e] text-xs sm:text-sm leading-relaxed max-w-[560px] mx-auto mb-10 sm:mb-12">
            To help you feel at ease and enjoy every moment of the celebrations, we&apos;ve
            <br className="hidden sm:inline" /> gathered a few thoughtful details we&apos;d love for you to know before the big day
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#cfc6bc]/75 max-w-[920px] mx-auto mb-10">
          {THINGS_TO_KNOW.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col items-center px-5 py-5 lg:py-2"
            >
              <div className="w-16 h-16 rounded-full border-2 border-[#7b675c] bg-white flex items-center justify-center mb-3.5 shadow-[0_3px_10px_rgba(117,97,87,0.08)]">
                {item.icon}
              </div>
              <h3 className="font-serif text-[#6b2d30] text-xl sm:text-[22px] font-medium mb-1.5">
                {item.title}
              </h3>
              <p className="font-sans text-[#7d7570] text-[11px] sm:text-[11.5px] leading-relaxed max-w-[185px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <SunburstDivider direction="up" className="max-w-[340px]" />
      </section>

      {/* Section 11: The Countdown Begins + Unified Bougainvillea Canopy & Royal Elephant Lotus Pond */}
      <section ref={footerWrapRef} className="relative w-full pt-8 sm:pt-12 bg-white">
        {/* Countdown Heading & Live Timer centered cleanly inside open transparent sky arch */}
        <motion.div
          style={{ y: countdownY }}
          className="relative z-20 max-w-[680px] mx-auto px-4 text-center pb-14 sm:pb-24 md:pb-32"
        >
          <h2
            className="maroon-heading mb-3"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.7rem)' }}
          >
            The countdown begins
          </h2>
          <p className="font-serif text-[#746b66] text-sm sm:text-[17px] leading-relaxed max-w-[440px] mx-auto mb-6">
            Our families are excited that you are able to join us in celebrating
            what we hope will be one of the happiest days of our lives
          </p>

          <StarDivider className="max-w-[360px] mb-7 sm:mb-9" />

          <div className="grid grid-cols-4 gap-3 sm:gap-8 max-w-[540px] mx-auto">
            {[
              { value: timeLeft.days, label: 'DAYS' },
              { value: timeLeft.hours, label: 'HOURS' },
              { value: timeLeft.minutes, label: 'MINUTES' },
              { value: timeLeft.seconds, label: 'SECONDS' },
            ].map((unit) => (
              <div key={unit.label} className="flex flex-col items-center">
                <span
                  className="font-sans font-bold tracking-tight leading-none text-[#e0b86c] tabular-nums"
                  style={{ fontSize: 'clamp(2.1rem, 5vw, 3.3rem)' }}
                >
                  {unit.value}
                </span>
                <span className="font-sans text-[#948b84] text-[9px] sm:text-[11px] tracking-[0.18em] uppercase mt-2">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Single Unified Bougainvillea + Chhatri Finial + Elephant Lotus Pond (zero horizontal split seam!) */}
        <motion.div
          style={{ y: pondY }}
          className="relative w-full -mt-32 sm:-mt-56 md:-mt-72 lg:-mt-80 z-10 pointer-events-none will-change-transform"
        >
          <img
            src={assetUrl('images/elephant-lotus-pond.png')}
            alt="Cascading pink bougainvillea framing a sandstone chhatri dome and ceremonial Indian elephant holding a pink lotus in a pond"
            className="w-full h-auto block object-cover select-none"
          />
        </motion.div>
      </section>
    </div>
  );
};
