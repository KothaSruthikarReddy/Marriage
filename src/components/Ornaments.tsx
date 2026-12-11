import React from 'react';

export const GaneshaEmblem: React.FC<{ className?: string }> = ({ className = 'w-14 h-16' }) => (
  <svg viewBox="0 0 120 135" fill="none" className={className} aria-label="Lord Ganesha Emblem">
    <path
      d="M60 8 C58 14, 62 18, 60 22 M48 22 C54 17, 66 17, 72 22 M43 28 C52 22, 68 22, 77 28"
      stroke="#8D3B3B"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path d="M55 31 C58 34, 62 34, 65 31 M60 27 L60 36" stroke="#C46B53" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M42 42 C48 35, 72 35, 78 42" stroke="#8D3B3B" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M47 47 C50 45, 53 45, 55 47" stroke="#8D3B3B" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M65 47 C67 45, 70 45, 73 47" stroke="#8D3B3B" strokeWidth="2.2" strokeLinecap="round" />
    <path
      d="M40 42 C24 44, 18 58, 25 71 C30 78, 39 75, 42 68"
      stroke="#8D3B3B"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M34 52 C27 56, 27 65, 34 68" stroke="#C46B53" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M80 42 C96 44, 102 58, 95 71 C90 78, 81 75, 78 68"
      stroke="#8D3B3B"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M86 52 C93 56, 93 65, 86 68" stroke="#C46B53" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M60 44 C64 56, 70 67, 65 81 C61 91, 47 92, 43 83 C41 78, 45 73, 50 75"
      stroke="#8D3B3B"
      strokeWidth="3.8"
      strokeLinecap="round"
    />
    <path d="M67 64 C73 66, 77 63, 76 59" stroke="#8D3B3B" strokeWidth="2.3" strokeLinecap="round" />
    <path
      d="M37 82 C30 96, 38 113, 60 115 C82 113, 90 96, 83 82"
      stroke="#8D3B3B"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M45 104 C53 110, 67 110, 75 104" stroke="#C46B53" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M46 123 C55 127, 65 127, 74 123" stroke="#8D3B3B" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const PinkLotus: React.FC<{ className?: string }> = ({ className = 'w-12 h-9' }) => (
  <svg viewBox="0 0 120 84" fill="none" className={className} aria-hidden="true">
    <path d="M60 10 C48 26, 46 48, 60 62 C74 48, 72 26, 60 10Z" fill="url(#lotusCenter)" />
    <path d="M36 20 C32 38, 42 56, 58 64 C54 44, 48 28, 36 20Z" fill="url(#lotusLeft)" />
    <path d="M84 20 C88 38, 78 56, 62 64 C66 44, 72 28, 84 20Z" fill="url(#lotusRight)" />
    <path d="M16 36 C22 54, 38 66, 58 68 C44 54, 32 42, 16 36Z" fill="url(#lotusOuter)" />
    <path d="M104 36 C98 54, 82 66, 62 68 C76 54, 88 42, 104 36Z" fill="url(#lotusOuter)" />
    <path d="M8 54 C22 68, 40 73, 58 70 C40 62, 24 56, 8 54Z" fill="#E34B88" opacity="0.88" />
    <path d="M112 54 C98 68, 80 73, 62 70 C80 62, 96 56, 112 54Z" fill="#E34B88" opacity="0.88" />
    <path d="M44 34 C46 50, 52 63, 60 68 C68 63, 74 50, 76 34 C66 42, 54 42, 44 34Z" fill="url(#lotusFront)" />
    <path d="M48 69 Q60 76 72 69 Q60 72 48 69Z" fill="#D59B49" />
    <defs>
      <linearGradient id="lotusCenter" x1="60" y1="10" x2="60" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E63B7E" />
        <stop offset="70%" stopColor="#F586B1" />
        <stop offset="100%" stopColor="#FBE0EC" />
      </linearGradient>
      <linearGradient id="lotusLeft" x1="34" y1="20" x2="58" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E63B7E" />
        <stop offset="100%" stopColor="#F8B4CF" />
      </linearGradient>
      <linearGradient id="lotusRight" x1="86" y1="20" x2="62" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E63B7E" />
        <stop offset="100%" stopColor="#F8B4CF" />
      </linearGradient>
      <linearGradient id="lotusOuter" x1="16" y1="36" x2="60" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DF3577" />
        <stop offset="100%" stopColor="#F6A4C4" />
      </linearGradient>
      <linearGradient id="lotusFront" x1="60" y1="34" x2="60" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F05995" />
        <stop offset="100%" stopColor="#FCE7F0" />
      </linearGradient>
    </defs>
  </svg>
);

export const FourPointStar: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-4 h-4',
  color = '#C59A54',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2 L14.1 9.9 L22 12 L14.1 14.1 L12 22 L9.9 14.1 L2 12 L9.9 9.9 Z"
      fill={color}
    />
  </svg>
);

export const StarDivider: React.FC<{ className?: string }> = ({ className = 'max-w-md' }) => (
  <div className={`w-full mx-auto flex items-center justify-center gap-3 ${className}`}>
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#cbb89b] to-[#cbb89b]" />
    <FourPointStar className="w-4 h-4 shrink-0" color="#C89B54" />
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#cbb89b] to-[#cbb89b]" />
  </div>
);

export const SunburstDivider: React.FC<{
  direction?: 'up' | 'down';
  className?: string;
}> = ({ direction = 'up', className = 'max-w-lg' }) => {
  const rays = [-82, -68, -54, -40, -26, -13, 0, 13, 26, 40, 54, 68, 82];
  return (
    <div className={`w-full mx-auto flex flex-col items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 420 76"
        className={`w-full max-w-[380px] h-auto mx-auto ${direction === 'down' ? 'scale-y-[-1]' : ''}`}
        fill="none"
      >
        <line x1="20" y1="64" x2="152" y2="64" stroke="#BFA888" strokeWidth="0.9" opacity="0.7" />
        <line x1="170" y1="64" x2="250" y2="64" stroke="#BFA888" strokeWidth="1" opacity="0.85" />
        <line x1="268" y1="64" x2="400" y2="64" stroke="#BFA888" strokeWidth="0.9" opacity="0.7" />
        <path d="M161 56 L162.5 62.5 L169 64 L162.5 65.5 L161 72 L159.5 65.5 L153 64 L159.5 62.5 Z" fill="#C49A57" />
        <path d="M259 56 L260.5 62.5 L267 64 L260.5 65.5 L259 72 L257.5 65.5 L251 64 L257.5 62.5 Z" fill="#C49A57" />
        <g transform="translate(210, 64)">
          {rays.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const len = deg === 0 ? 52 : Math.abs(deg) > 65 ? 48 : 50;
            const x2 = Math.sin(rad) * len;
            const y2 = -Math.cos(rad) * len;
            return (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="url(#rayGrad)"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
            );
          })}
          <ellipse cx="0" cy="-1.5" rx="14" ry="4" fill="#D4AA63" opacity="0.45" />
        </g>
        <defs>
          <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="-52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B88E4A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D8C29B" stopOpacity="0.25" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const BrassBell: React.FC<{
  length?: number;
  withMarigold?: boolean;
  size?: number;
  className?: string;
}> = ({ length = 150, withMarigold = false, size = 38, className = '' }) => {
  const totalHeight = length + size + 14;
  const cx = (size + 12) / 2;
  return (
    <svg
      width={size + 12}
      height={totalHeight}
      viewBox={`0 0 ${size + 12} ${totalHeight}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bellMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D4512" />
          <stop offset="28%" stopColor="#D7A149" />
          <stop offset="48%" stopColor="#FFF0B2" />
          <stop offset="72%" stopColor="#B8802C" />
          <stop offset="100%" stopColor="#5D3A0D" />
        </linearGradient>
      </defs>

      {/* Chain or Marigold Garland (solid metallic stroke + bead links so zero-width line never fails gradient) */}
      {!withMarigold ? (
        <g>
          <line x1={cx} y1="0" x2={cx} y2={length} stroke="#A87429" strokeWidth="1.9" />
          {Array.from({ length: Math.floor(length / 10) }).map((_, i) => (
            <circle key={i} cx={cx} cy={5 + i * 10} r="1.4" fill="#E6C275" opacity="0.8" />
          ))}
        </g>
      ) : (
        <g>
          <line x1={cx} y1="0" x2={cx} y2={length} stroke="#8B4D18" strokeWidth="2" />
          {Array.from({ length: Math.floor(length / 13) }).map((_, i) => {
            const cy = 7 + i * 13;
            const isPink = i % 3 === 1;
            const isCream = i % 4 === 3;
            const color = isPink ? '#D44D5C' : isCream ? '#FBE7C6' : '#F29D28';
            const inner = isPink ? '#F29AA4' : isCream ? '#E6B87A' : '#FFCD58';
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={isPink ? 4.4 : 4.8} fill={color} stroke="#9E5718" strokeWidth="0.5" />
                <circle cx={cx - 0.8} cy={cy - 0.8} r="1.9" fill={inner} />
              </g>
            );
          })}
        </g>
      )}

      {/* Bell body */}
      <g transform={`translate(6, ${length - 2})`}>
        <circle cx={size / 2} cy="4" r="3.5" stroke="#8C5F1C" strokeWidth="1.8" fill="#E8BE6E" />
        <ellipse cx={size / 2} cy="9.5" rx={size * 0.16} ry="3" fill="url(#bellMetal)" />
        <path
          d={`M ${size * 0.32} 11 C ${size * 0.25} 18, ${size * 0.22} 24, ${size * 0.08} ${size * 0.78} L ${size * 0.03} ${size * 0.84} L ${size * 0.97} ${size * 0.84} L ${size * 0.92} ${size * 0.78} C ${size * 0.78} 24, ${size * 0.75} 18, ${size * 0.68} 11 Z`}
          fill="url(#bellMetal)"
          stroke="#6A4210"
          strokeWidth="0.8"
        />
        <path d={`M ${size * 0.24} ${size * 0.42} Q ${size / 2} ${size * 0.46} ${size * 0.76} ${size * 0.42}`} stroke="#784B14" strokeWidth="1" opacity="0.65" />
        <path d={`M ${size * 0.12} ${size * 0.72} Q ${size / 2} ${size * 0.77} ${size * 0.88} ${size * 0.72}`} stroke="#784B14" strokeWidth="1.1" opacity="0.7" />
        <ellipse cx={size / 2} cy={size * 0.85} rx={size * 0.47} ry="3.2" fill="#4E2F0A" />
        <circle cx={size / 2} cy={size * 0.91} r="3.2" fill="#C48F35" stroke="#5A370B" strokeWidth="0.8" />
      </g>
    </svg>
  );
};
