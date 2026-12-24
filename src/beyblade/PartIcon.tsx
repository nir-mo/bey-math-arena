import { useId } from 'react';
import { BeySlot } from './data';
import { mix, bladePoints } from './BeyTop';

interface PartIconProps {
  slot: BeySlot;
  color: string;
  size?: number;
  motif?: string;
  teeth?: number;
}

// Slot-specific part artwork: blade = sawblade, disc = metal ring, tip = cone
export const PartIcon = ({ slot, color, size = 56, motif, teeth = 10 }: PartIconProps) => {
  const id = useId();
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ filter: `drop-shadow(0 0 ${Math.max(3, size / 10)}px ${color})` }}
    >
      <defs>
        <radialGradient id={`${id}-g`}>
          <stop offset="30%" stopColor={mix(color, 255, 0.5)} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={mix(color, 255, 0.6)} />
          <stop offset="100%" stopColor={mix(color, 0, 0.35)} />
        </linearGradient>
      </defs>

      {slot === 'blade' && (
        <>
          <polygon
            points={bladePoints(teeth, 46, 32)}
            fill={`url(#${id}-g)`}
            stroke={mix(color, 0, 0.35)}
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="14" fill="#0f172a" stroke={mix(color, 0, 0.35)} strokeWidth="1.5" />
        </>
      )}

      {slot === 'disc' && (
        <>
          <circle cx="50" cy="50" r="36" fill="none" stroke={`url(#${id}-m)`} strokeWidth="17" />
          {[0, 60, 120, 180, 240, 300].map(deg => {
            const r = ((deg + 30) * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={50 + 36 * Math.cos(r)}
                cy={50 + 36 * Math.sin(r)}
                r="3.5"
                fill="rgba(0,0,0,0.4)"
              />
            );
          })}
        </>
      )}

      {slot === 'tip' && (
        <>
          <path
            d={'M 28 22 H 72 L 58 72 A 9 9 0 0 1 42 72 Z'}
            fill={`url(#${id}-m)`}
            stroke={mix(color, 0, 0.35)}
            strokeWidth="1.5"
          />
          <ellipse cx="50" cy="22" rx="22" ry="7" fill={`url(#${id}-g)`} stroke={mix(color, 0, 0.35)} strokeWidth="1.5" />
          <circle cx="50" cy="81" r="5" fill={mix(color, 255, 0.4)} />
        </>
      )}

      {/* Part motif stamp */}
      {motif && (
        <text x="50" y={slot === 'tip' ? 48 : 57} textAnchor="middle" fontSize="18">
          {motif}
        </text>
      )}
    </svg>
  );
};
