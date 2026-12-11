import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Copy, Crosshair, ExternalLink, Minus, Plus } from 'lucide-react';

interface LocationItem {
  id: string;
  pillLabel: string;
  venueName: string;
  address: string;
  pinX: number;
  pinY: number;
  mapsQuery: string;
}

const LOCATIONS: LocationItem[] = [
  {
    id: 'loc-1',
    pillLabel: 'Royal Courtyard Mandap',
    venueName: 'Royal Courtyard Mandap',
    address: 'Lotus Heritage Wing, Fateh Sagar Rd, Udaipur, RJ 313001',
    pinX: 50,
    pinY: 46,
    mapsQuery: 'Fateh+Sagar+Road+Udaipur+Rajasthan',
  },
  {
    id: 'loc-2',
    pillLabel: 'Durbar Sangeet Hall',
    venueName: 'Durbar Sangeet Hall',
    address: 'Pichola Lakefront Terrace, Udaipur, RJ 313001',
    pinX: 62,
    pinY: 36,
    mapsQuery: 'Lake+Pichola+Udaipur+Rajasthan',
  },
  {
    id: 'loc-3',
    pillLabel: 'Amrai Floral Lawns',
    venueName: 'Amrai Floral Lawns',
    address: 'Chandpole Garden Estate, Udaipur, RJ 313001',
    pinX: 38,
    pinY: 56,
    mapsQuery: 'Amrai+Ghat+Udaipur+Rajasthan',
  },
  {
    id: 'loc-4',
    pillLabel: 'Grand Pavilion Ballroom',
    venueName: 'Grand Pavilion Ballroom',
    address: 'City Palace Precinct, Jagdish Chowk, Udaipur, RJ 313001',
    pinX: 54,
    pinY: 64,
    mapsQuery: 'City+Palace+Udaipur+Rajasthan',
  },
];

export const VenueAndRsvpSection: React.FC<{
  activeLocationId?: string;
  onSelectLocation?: (id: string) => void;
}> = ({ activeLocationId, onSelectLocation }) => {
  const [selectedLocId, setSelectedLocId] = useState<string>(LOCATIONS[0].id);
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [mapInteractive, setMapInteractive] = useState<boolean>(false);
  const [showNearby, setShowNearby] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const [fullName, setFullName] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [guestsCount, setGuestsCount] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<'event' | 'guests' | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onDocClick = (ev: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(ev.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    if (activeLocationId) setSelectedLocId(activeLocationId);
  }, [activeLocationId]);

  const handleSelectLoc = (id: string) => {
    setSelectedLocId(id);
    if (onSelectLocation) onSelectLocation(id);
  };

  const activeLocation = LOCATIONS.find((l) => l.id === selectedLocId) ?? LOCATIONS[0];

  const handleCopyAddress = async () => {
    const text = `${activeLocation.venueName} — ${activeLocation.address}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore if clipboard blocked
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guestName = fullName.trim() || 'Guest';
    const eventChoice = selectedEvent || 'Shaadi Celebration';
    const guests = guestsCount || '1 Guest';
    const msg = `Namaste! I am ${guestName} confirming my presence for ${eventChoice} (${guests}) at Akash & Drashti's wedding.`;
    setSubmittedNotice(`RSVP prepared for ${guestName} (${guests})`);
    setTimeout(() => setSubmittedNotice(null), 4000);
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="venue-section" className="relative z-30 w-full bg-white pt-0 pb-8 px-3 sm:px-6 overflow-visible">
      {/* Seamlessly connected lower half of the scalloped architectural panel beneath the Couple Photo */}
      <div className="relative max-w-[1172px] mx-auto rounded-b-[44px] sm:rounded-b-[64px] border-x border-b border-[#dbcca8]/85 bg-white pt-8 sm:pt-12 pb-12 px-4 sm:px-10 shadow-[0_12px_34px_rgba(120,100,72,0.04)]">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.42 }}
          className="maroon-heading text-center mb-8 sm:mb-10"
          style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.35rem)' }}
        >
          Looking forward to see you
        </motion.h2>

        {/* Map + Venue Selector Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 max-w-[920px] mx-auto items-stretch"
        >
          {/* Left Column: Stylized Interactive Map */}
          <div className="md:col-span-6 relative rounded-2xl overflow-hidden border border-[#dfd8cc] shadow-[0_6px_22px_rgba(90,74,56,0.1)] bg-[#e9ece6] min-h-[290px] sm:min-h-[325px]">
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out origin-center cursor-pointer"
              style={{ transform: `scale(${mapZoom})` }}
              onClick={() => setMapInteractive((v) => !v)}
            >
              <svg viewBox="0 0 500 360" className="w-full h-full object-cover select-none">
                <rect width="500" height="360" fill="#eef0eb" />
                <path d="M0 0 H155 C135 80, 110 120, 75 170 L0 190 Z" fill="#b8dea3" opacity="0.7" />
                <path d="M0 205 L110 220 C125 275, 115 315, 140 360 H0 Z" fill="#c7e4b4" opacity="0.72" />
                <path d="M350 220 L500 180 V360 H320 Z" fill="#cbe5bc" opacity="0.65" />
                <path d="M165 40 H280 V140 H155 Z" fill="#e0dcee" opacity="0.75" />
                <path d="M295 85 H430 V200 H285 Z" fill="#e4e0ef" opacity="0.7" />
                <path d="M125 180 H275 V310 H155 Z" fill="#e3e0ee" opacity="0.65" />
                <path
                  d="M445 0 C435 65, 470 115, 455 180 C435 235, 395 270, 415 360 H455 C445 270, 475 235, 488 180 C498 115, 472 65, 485 0 Z"
                  fill="#a6d2ec"
                  opacity="0.82"
                />
                <g stroke="#ffffff" strokeWidth="2.4" fill="none" opacity="0.9">
                  <path d="M40 70 L240 100 L420 60" />
                  <path d="M60 155 L260 145 L455 160" />
                  <path d="M90 250 L270 255 L410 285" />
                  <path d="M160 10 L185 350" />
                  <path d="M315 10 L290 350" />
                  <path d="M370 20 L355 245" />
                </g>
                <path d="M190 0 C198 110, 210 230, 175 360" stroke="#f7dc84" strokeWidth="5" fill="none" />
                <path d="M240 0 C235 80, 232 150, 245 215 L110 360" stroke="#c88d8a" strokeWidth="7" fill="none" />
                <path d="M240 0 C235 80, 232 150, 245 215 L110 360" stroke="#e4a9a5" strokeWidth="4" fill="none" />
                <path d="M500 95 L245 215 L500 265" stroke="#c88d8a" strokeWidth="6.5" fill="none" />
                <path d="M500 95 L245 215 L500 265" stroke="#e4a9a5" strokeWidth="3.5" fill="none" />
                <g fill="#6d7276" fontFamily="DM Sans, sans-serif" fontSize="10.5" fontWeight="500">
                  <text x="195" y="45">Fateh Sagar</text>
                  <text x="305" y="90">Lake Pichola</text>
                  <text x="290" y="148">City Palace Rd</text>
                  <text x="115" y="146">Amrai Ghat</text>
                  <text x="225" y="255">Jagdish Chowk</text>
                  <text x="65" y="275">Sajjan</text>
                  <text x="68" y="288">Garh</text>
                </g>

                {showNearby && (
                  <g>
                    <circle cx="170" cy="120" r="5" fill="#ba491b" />
                    <text x="178" y="123" fontSize="9.5" fill="#4a3531" fontWeight="600">Valet Gate</text>
                    <circle cx="330" cy="170" r="5" fill="#ba491b" />
                    <text x="338" y="173" fontSize="9.5" fill="#4a3531" fontWeight="600">Guest Stay</text>
                  </g>
                )}
              </svg>

              {/* Animated Red Location Pin */}
              <div
                className="absolute -translate-x-1/2 -translate-y-full transition-all duration-500 ease-out pointer-events-none"
                style={{ left: `${activeLocation.pinX}%`, top: `${activeLocation.pinY}%` }}
              >
                <div className="relative flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#d93025] border-2 border-white shadow-lg flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[9px] border-l-transparent border-r-transparent border-t-[#d93025] -mt-1" />
                  <div className="w-4 h-1.5 bg-black/20 rounded-full blur-[1px] mt-0.5" />
                </div>
              </div>
            </div>

            <div className="absolute top-3 left-3 z-10 flex flex-col bg-white/95 rounded-lg shadow-md border border-black/10 overflow-hidden">
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                className="w-7 h-7 flex items-center justify-center text-[#555] hover:bg-gray-100 border-b border-gray-200 cursor-pointer"
                aria-label="Zoom in map"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
                className="w-7 h-7 flex items-center justify-center text-[#555] hover:bg-gray-100 cursor-pointer"
                aria-label="Zoom out map"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowNearby((v) => !v)}
              className={`absolute top-3 right-3 z-10 px-3 py-1 rounded-full text-[11px] font-medium shadow-md backdrop-blur-sm transition-colors cursor-pointer ${
                showNearby
                  ? 'bg-[#ba491b] text-white'
                  : 'bg-[#46494c]/85 hover:bg-[#35383b] text-white'
              }`}
            >
              Nearby Location
            </button>

            {!mapInteractive && (
              <button
                type="button"
                onClick={() => setMapInteractive(true)}
                style={{ left: `${activeLocation.pinX}%`, top: `${activeLocation.pinY + 5}%` }}
                className="absolute -translate-x-1/2 z-10 px-3.5 py-1 rounded-full bg-[#3f4246]/90 text-white text-[10.5px] font-medium shadow-lg whitespace-nowrap hover:bg-[#2c2e31] transition-all cursor-pointer"
              >
                Tap to interact with map
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setMapZoom(1);
                setMapInteractive(false);
              }}
              className="absolute bottom-3 left-3 z-10 w-7 h-7 rounded-md bg-[#46494c]/85 hover:bg-[#35383b] text-white flex items-center justify-center shadow-md cursor-pointer"
              aria-label="Recenter map"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full bg-[#46494c]/88 hover:bg-[#2f3235] text-white text-[11px] font-medium flex items-center gap-1.5 shadow-md transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Right Column: Gold Venue Card + 4 Location Pills */}
          <div className="md:col-span-6 flex flex-col justify-between gap-3">
            <div
              className="relative rounded-xl p-5 sm:p-6 min-h-[126px] flex flex-col justify-between shadow-[0_6px_18px_rgba(165,126,56,0.16)]"
              style={{
                background: 'linear-gradient(135deg, #e5c37c 0%, #d8ae5d 100%)',
              }}
            >
              <div>
                <h3 className="font-sans font-semibold text-[#47331b] text-base sm:text-[17px]">
                  {activeLocation.venueName}
                </h3>
                <p className="font-sans text-[#6b5231] text-xs sm:text-[13px] mt-1">
                  {activeLocation.address}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="self-end flex items-center gap-1 text-[#5f4729] hover:text-[#3d2b14] text-xs font-medium mt-3 cursor-pointer"
                aria-label="Copy venue address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {LOCATIONS.map((loc) => {
                const isActive = loc.id === activeLocation.id;
                return (
                  <button
                    type="button"
                    key={loc.id}
                    onClick={() => handleSelectLoc(loc.id)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'text-white shadow-[0_4px_14px_rgba(186,73,27,0.3)] border border-[#a03a11]'
                        : 'bg-[#f1f3f7] hover:bg-[#e7ebf2] text-[#6d737d] border border-[#e3e6ec]'
                    }`}
                    style={
                      isActive
                        ? {
                            background: 'linear-gradient(180deg, #c75323 0%, #a93c11 100%)',
                          }
                        : undefined
                    }
                  >
                    {loc.pillLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* RSVP Form Card with custom React single-chevron dropdowns */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.42, delay: 0.05 }}
          className="max-w-[440px] mx-auto mt-10 sm:mt-12 bg-white/95 rounded-2xl p-5 sm:p-6 shadow-[0_10px_28px_rgba(120,104,84,0.08)] border border-[#ece6dc]"
        >
          <h3 className="font-sans font-semibold text-[#5b5652] text-sm sm:text-[15px] mb-3.5">
            Please confirm your presence
          </h3>

          <form ref={formRef} onSubmit={handleRsvpSubmit} className="space-y-3">
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-lg bg-[#f3f5f8] border border-[#e8ebf0] px-3.5 py-2.5 text-xs sm:text-sm text-[#4a3531] placeholder:text-[#9ea4ae] focus:outline-none focus:border-[#cfa25a]"
            />

            <div className="grid grid-cols-2 gap-3">
              {/* Custom Single-Chevron Select Event Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu((m) => (m === 'event' ? null : 'event'))}
                  className="w-full flex items-center justify-between rounded-lg bg-[#f3f5f8] border border-[#e8ebf0] px-3.5 py-2.5 text-xs sm:text-sm text-[#6b7078] focus:outline-none focus:border-[#cfa25a] cursor-pointer text-left"
                  aria-haspopup="listbox"
                  aria-expanded={openMenu === 'event'}
                >
                  <span className={selectedEvent ? 'text-[#4a3531]' : 'text-[#8c929d]'}>
                    {selectedEvent || 'Select Event'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#9ea4ae] transition-transform ${
                      openMenu === 'event' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openMenu === 'event' && (
                    <motion.ul
                      role="listbox"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 mt-1 z-30 bg-white rounded-lg border border-[#e5dfd4] shadow-lg py-1 text-xs sm:text-sm text-[#4a3531]"
                    >
                      {['Mehendi & Haldi', 'Sangeet Night', 'Shaadi & Baraat', 'Reception', 'All Celebrations'].map(
                        (opt) => (
                          <li key={opt}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedEvent(opt);
                                setOpenMenu(null);
                              }}
                              className="w-full text-left px-3.5 py-1.5 hover:bg-[#f7f2ea] cursor-pointer"
                            >
                              {opt}
                            </button>
                          </li>
                        )
                      )}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Custom Single-Chevron No. of Guests Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu((m) => (m === 'guests' ? null : 'guests'))}
                  className="w-full flex items-center justify-between rounded-lg bg-[#f3f5f8] border border-[#e8ebf0] px-3.5 py-2.5 text-xs sm:text-sm text-[#6b7078] focus:outline-none focus:border-[#cfa25a] cursor-pointer text-left"
                  aria-haspopup="listbox"
                  aria-expanded={openMenu === 'guests'}
                >
                  <span className={guestsCount ? 'text-[#4a3531]' : 'text-[#8c929d]'}>
                    {guestsCount || 'No. of Guests'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#9ea4ae] transition-transform ${
                      openMenu === 'guests' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openMenu === 'guests' && (
                    <motion.ul
                      role="listbox"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 mt-1 z-30 bg-white rounded-lg border border-[#e5dfd4] shadow-lg py-1 text-xs sm:text-sm text-[#4a3531]"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests'].map((opt) => (
                        <li key={opt}>
                          <button
                            type="button"
                            onClick={() => {
                              setGuestsCount(opt);
                              setOpenMenu(null);
                            }}
                            className="w-full text-left px-3.5 py-1.5 hover:bg-[#f7f2ea] cursor-pointer"
                          >
                            {opt}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg py-2.5 px-4 bg-[#77e593] hover:bg-[#64d682] active:scale-[0.99] text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(104,221,134,0.38)] transition-all cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.47 1.33 4.98L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.25h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.55 2 12.03 2zm5.81 14.16c-.24.68-1.41 1.31-1.95 1.39-.49.07-1.12.11-1.81-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.96-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.59.83 2.02.9 2.17.07.14.12.31.02.5-.09.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
              </svg>
              <span>Send via WhatsApp</span>
            </button>

            {submittedNotice && (
              <p className="text-center text-xs text-[#2d8a4e] font-medium pt-1">
                {submittedNotice}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};
