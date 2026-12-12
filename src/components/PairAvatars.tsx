import React from 'react';

interface AvatarProps {
  size?: number;
  className?: string;
  expression?: 'happy' | 'tongue' | 'pout' | 'smile' | 'open';
}

const Eyes: React.FC<{ expression: AvatarProps['expression']; y: number; lx: number; rx: number; color: string }> = ({ expression, y, lx, rx, color }) => {
  if (expression === 'happy') {
    return (
      <g stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d={`M${lx - 6} ${y + 2} Q${lx} ${y - 5} ${lx + 6} ${y + 2}`} />
        <path d={`M${rx - 6} ${y + 2} Q${rx} ${y - 5} ${rx + 6} ${y + 2}`} />
      </g>
    );
  }
  return (
    <g>
      <circle cx={lx} cy={y} r="5" fill={color} />
      <circle cx={rx} cy={y} r="5" fill={color} />
      <circle cx={lx - 1.5} cy={y - 1.5} r="1.6" fill="#fff" />
      <circle cx={rx - 1.5} cy={y - 1.5} r="1.6" fill="#fff" />
    </g>
  );
};

const Mouth: React.FC<{ expression: AvatarProps['expression']; cx: number; y: number; color: string }> = ({ expression, cx, y, color }) => {
  switch (expression) {
    case 'tongue':
      return (
        <g>
          <path d={`M${cx - 7} ${y} Q${cx} ${y + 9} ${cx + 7} ${y}`} fill="#5b2a2a" stroke={color} strokeWidth="2" />
          <ellipse cx={cx} cy={y + 5} rx="3.5" ry="2.5" fill="#f87171" />
        </g>
      );
    case 'pout':
      return <path d={`M${cx - 5} ${y + 4} Q${cx} ${y - 1} ${cx + 5} ${y + 4}`} stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
    case 'open':
      return <ellipse cx={cx} cy={y + 3} rx="5" ry="6" fill="#5b2a2a" stroke={color} strokeWidth="2" />;
    default:
      return <path d={`M${cx - 6} ${y} Q${cx} ${y + 6} ${cx + 6} ${y}`} stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
  }
};

/** Pudding the cream bunny */
export const BunnyAvatar: React.FC<AvatarProps> = ({ size = 64, className = '', expression = 'tongue' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`select-none ${className}`}>
    <ellipse cx="34" cy="22" rx="9" ry="22" fill="#fff8ec" stroke="#6b5a4a" strokeWidth="3" transform="rotate(-12 34 22)" />
    <ellipse cx="66" cy="22" rx="9" ry="22" fill="#fff8ec" stroke="#6b5a4a" strokeWidth="3" transform="rotate(12 66 22)" />
    <ellipse cx="34" cy="24" rx="4" ry="14" fill="#fbcfe8" transform="rotate(-12 34 24)" />
    <ellipse cx="66" cy="24" rx="4" ry="14" fill="#fbcfe8" transform="rotate(12 66 24)" />
    <ellipse cx="50" cy="60" rx="38" ry="32" fill="#fff8ec" stroke="#6b5a4a" strokeWidth="3" />
    <Eyes expression={expression} y={56} lx={36} rx={64} color="#3b2f2a" />
    <ellipse cx="26" cy="68" rx="7" ry="4.5" fill="#fda4af" opacity="0.8" />
    <ellipse cx="74" cy="68" rx="7" ry="4.5" fill="#fda4af" opacity="0.8" />
    <path d="M47 63 L53 63 L50 67 Z" fill="#f472b6" />
    <Mouth expression={expression} cx={50} y={70} color="#3b2f2a" />
    <circle cx="78" cy="38" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
  </svg>
);

/** Bean the little tanuki */
export const TanukiAvatar: React.FC<AvatarProps> = ({ size = 64, className = '', expression = 'smile' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`select-none ${className}`}>
    <path d="M18 34 L22 12 L40 26 Z" fill="#8b6b4a" stroke="#4a3426" strokeWidth="3" strokeLinejoin="round" />
    <path d="M82 34 L78 12 L60 26 Z" fill="#8b6b4a" stroke="#4a3426" strokeWidth="3" strokeLinejoin="round" />
    <ellipse cx="50" cy="58" rx="39" ry="34" fill="#a9825c" stroke="#4a3426" strokeWidth="3" />
    <ellipse cx="34" cy="55" rx="12" ry="9" fill="#5b4332" transform="rotate(-15 34 55)" />
    <ellipse cx="66" cy="55" rx="12" ry="9" fill="#5b4332" transform="rotate(15 66 55)" />
    <ellipse cx="50" cy="72" rx="20" ry="15" fill="#f3e3c8" />
    <Eyes expression={expression} y={55} lx={35} rx={65} color="#fdf6e3" />
    <ellipse cx="50" cy="66" rx="5" ry="3.5" fill="#2b1d14" />
    <Mouth expression={expression} cx={50} y={73} color="#2b1d14" />
    <ellipse cx="22" cy="72" rx="6" ry="4" fill="#f9a8a8" opacity="0.7" />
    <ellipse cx="78" cy="72" rx="6" ry="4" fill="#f9a8a8" opacity="0.7" />
  </svg>
);
