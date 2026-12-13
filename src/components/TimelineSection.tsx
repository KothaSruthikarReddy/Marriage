import React from 'react';
import { motion } from 'framer-motion';
import { FourPointStar, PinkLotus } from './Ornaments';
import { assetUrl } from '../utils/assetUrl';

export interface TimelineEvent {
  id: string;
  locationId: string;
  title: string;
  day: string;
  date: string;
  city: string;
  time: string;
  note: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 'mehendi', locationId: 'loc-3', title: 'Mehendi', day: 'Thursday', date: '10th Dec 2026', city: 'Udaipur, Rajasthan', time: '2 PM Onwards', note: 'More details below' },
  { id: 'haldi', locationId: 'loc-3', title: 'Haldi', day: 'Friday', date: '11th Dec 2026', city: 'Udaipur, Rajasthan', time: '10 AM Onwards', note: 'More details below' },
  { id: 'sangeet', locationId: 'loc-2', title: 'Sangeet', day: 'Friday', date: '11th Dec 2026', city: 'Udaipur, Rajasthan', time: '7 PM Onwards', note: 'More details below' },
  { id: 'baraat', locationId: 'loc-1', title: 'Baraat', day: 'Saturday', date: '12th Dec 2026', city: 'Udaipur, Rajasthan', time: '4 PM Onwards', note: 'More details below' },
  { id: 'shaadi', locationId: 'loc-1', title: 'Shaadi', day: 'Saturday', date: '12th Dec 2026', city: 'Udaipur, Rajasthan', time: '7 PM Onwards', note: 'More details below' },
  { id: 'reception', locationId: 'loc-4', title: 'Reception', day: 'Sunday', date: '13th Dec 2026', city: 'Udaipur, Rajasthan', time: '8 PM Onwards', note: 'More details below' },
];

const ScallopedCardFrame: React.FC = () => (
  <svg
    viewBox="0 0 220 310"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full pointer-events-none select-none drop-shadow-[0_8px_18px_rgba(122,88,42,0.14)]"
    aria-hidden="true"
  >
    <path
      d="M 110 6
         C 138 6, 152 24, 158 40
         C 178 40, 190 54, 190 70
         L 206 78
         L 206 228
         L 190 236
         C 190 252, 178 266, 158 266
         C 152 282, 138 302, 110 302
         C 82 302, 68 282, 62 266
         C 42 266, 30 252, 30 236
         L 14 228
         L 14 78
         L 30 70
         C 30 54, 42 40, 62 40
         C 68 24, 82 6, 110 6 Z"
      fill="#FBF9F6"
      stroke="#C99E61"
      strokeWidth="2.2"
    />
    <path
      d="M 110 13
         C 134 13, 146 29, 152 45
         C 170 46, 182 58, 183 73
         L 199 81
         L 199 225
         L 183 233
         C 182 248, 170 260, 152 261
         C 146 277, 134 295, 110 295
         C 86 295, 74 277, 68 261
         C 50 260, 38 248, 37 233
         L 21 225
         L 21 81
         L 37 73
         C 38 58, 50 46, 68 45
         C 74 29, 86 13, 110 13 Z"
      fill="none"
      stroke="#E2C79A"
      strokeWidth="1.1"
    />
    <circle cx="110" cy="24" r="1.8" fill="#CFA468" opacity="0.7" />
    <line x1="48" y1="244" x2="172" y2="244" stroke="#D5BC94" strokeWidth="0.8" opacity="0.75" />
    <circle cx="28" cy="224" r="2.2" fill="#CFA468" opacity="0.65" />
    <circle cx="192" cy="224" r="2.2" fill="#CFA468" opacity="0.65" />
    {[-68, -50, -32, -16, 0, 16, 32, 50, 68].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const x2 = 110 + Math.sin(rad) * 34;
      const y2 = 244 + Math.cos(rad) * 34;
      return (
        <line
          key={deg}
          x1="110"
          y1="244"
          x2={x2.toFixed(1)}
          y2={y2.toFixed(1)}
          stroke="#D7BF97"
          strokeWidth="0.75"
          opacity="0.7"
        />
      );
    })}
    <ellipse cx="110" cy="245" rx="7" ry="2.2" fill="#D4AA68" opacity="0.45" />
  </svg>
);

export const TimelineSection: React.FC<{
  onSelectEventLocation?: (locationId: string) => void;
}> = ({ onSelectEventLocation }) => {
  const handleCardClick = (locationId: string) => {
    if (onSelectEventLocation) onSelectEventLocation(locationId);
    const el = document.getElementById('venue-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="timeline-section"
      className="relative w-full pt-8 sm:pt-12 pb-0 bg-[#F1E3D0] -mt-8 sm:-mt-12 z-20"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.42 }}
        >
          <h2
            className="maroon-heading leading-tight"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
          >
            Wedding Celebration Timeline
          </h2>
          <p className="font-sans text-[#756456] text-xs sm:text-sm md:text-[15px] tracking-wide mt-1.5 mb-10 sm:mb-12">
            Mark Your Calendars, We Can&apos;t Wait to Celebrate
          </p>
        </motion.div>

        {/* 6 Staggered Scalloped Timeline Plaques */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 max-w-[1160px] mx-auto">
          {TIMELINE_EVENTS.map((ev, index) => (
            <motion.button
              type="button"
              key={ev.id}
              onClick={() => handleCardClick(ev.locationId)}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative aspect-[220/310] w-full flex flex-col items-center justify-center px-4 pt-9 pb-14 text-center cursor-pointer focus:outline-none"
            >
              <ScallopedCardFrame />
              <div className="relative z-10 flex flex-col items-center">
                <h3 className="font-display text-[#723336] text-xl sm:text-[22px] font-medium mb-2 group-hover:text-[#9c453c] transition-colors">
                  {ev.title}
                </h3>
                <p className="font-sans text-[#6d645e] text-[10.5px] sm:text-[11px] font-medium leading-[1.55]">
                  {ev.day}
                </p>
                <p className="font-sans text-[#6d645e] text-[10.5px] sm:text-[11px] leading-[1.55]">
                  {ev.date}
                </p>
                <p className="font-sans text-[#7b716b] text-[10px] sm:text-[10.5px] leading-[1.55]">
                  {ev.city}
                </p>
                <p className="font-sans text-[#5f5651] text-[10.5px] sm:text-[11px] font-medium leading-[1.55] mt-0.5">
                  {ev.time}
                </p>
                <span className="font-sans text-[#8f7f70] text-[9.5px] sm:text-[10px] mt-2.5 tracking-tight group-hover:underline">
                  {ev.note}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Pink Lotus & Hairline Divider directly above Mandap Floral Crown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-8 sm:mt-10 pb-2 flex flex-col items-center"
        >
          <PinkLotus className="w-11 h-8 sm:w-12 sm:h-9 -mb-1" />
          <div className="flex items-center justify-center w-48 sm:w-64 gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c6a77b]" />
            <FourPointStar className="w-2.5 h-2.5 shrink-0" color="#C49A57" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c6a77b]" />
          </div>
        </motion.div>
      </div>

      {/* Section 6: Background-Removed Opulent Floral Mandap Stage transitioning #F1E3D0 -> pure #FFFFFF along curved marble perspective */}
      <div className="relative w-full bg-[#F1E3D0] pt-2 overflow-hidden">
        {/* Faint golden Mughal ogee diamond wall reliefs on #F1E3D0 above stage line */}
        <svg
          viewBox="0 0 120 150"
          className="hidden md:block absolute left-[6%] top-[34%] w-28 lg:w-36 h-auto text-[#dfbe81] opacity-35 pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M60 4 C72 28, 94 52, 114 75 C94 98, 72 122, 60 146 C48 122, 26 98, 6 75 C26 52, 48 28, 60 4 Z" />
        </svg>
        <svg
          viewBox="0 0 120 150"
          className="hidden md:block absolute right-[6%] top-[34%] w-28 lg:w-36 h-auto text-[#dfbe81] opacity-35 pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M60 4 C72 28, 94 52, 114 75 C94 98, 72 122, 60 146 C48 122, 26 98, 6 75 C26 52, 48 28, 60 4 Z" />
        </svg>

        {/* Wrapper locked 1:1 to mandap-stage.png (1344x842) aspect so curved white floor SVG aligns pixel-for-pixel */}
        <div className="relative w-full">
          <svg
            viewBox="0 0 1344 842"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M 0 842 Q 55 678 230 636 L 1114 636 Q 1289 678 1344 842 Z"
              fill="#FFFFFF"
            />
          </svg>
          <img
            src={assetUrl('images/mandap-stage.png')}
            alt="Ornate Indian wedding mandap stage with crimson velvet curtains, rose-draped marble columns, chandelier, and cream-gold sofa"
            className="relative z-10 w-full h-auto block object-cover select-none"
          />
        </div>
      </div>
    </section>
  );
};
