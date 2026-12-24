import { useId } from 'react';
import { cn } from '@/lib/utils';

interface BeyTopProps {
  bladeColor: string;
  discColor: string;
  tipColor: string;
  size?: number;
  spinning?: boolean;
  defeated?: boolean;
  spinSeconds?: number;
  teeth?: number;
  motif?: string;
}

// Mix a #rrggbb hex color toward white (target=255) or black (target=0)
export const mix = (hex: string, target: number, ratio: number): string => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => {
    const c = (n >> shift) & 0xff;
    return Math.round(c + (target - c) * ratio);
  };
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
};

// Sawblade outline: alternating outer teeth and inner notches around the center
export const bladePoints = (teeth: number, outer: number, inner: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * 2 * Math.PI;
    const b = ((i + 0.5) / teeth) * 2 * Math.PI;
    pts.push(`${50 + outer * Math.cos(a)},${50 + outer * Math.sin(a)}`);
    pts.push(`${50 + inner * Math.cos(b)},${50 + inner * Math.sin(b)}`);
  }
  return pts.join(' ');
};

export const BeyTop = ({
  bladeColor,
  discColor,
  tipColor,
  size = 96,
  spinning = false,
  defeated = false,
  spinSeconds = 0.5,
  teeth = 12,
  motif,
}: BeyTopProps) => {
  const id = useId();
  return (
    <div
      className={cn(
        'transition-all duration-700',
        spinning && 'animate-spin',
        defeated && 'rotate-[60deg] opacity-50 grayscale',
      )}
      style={{
        width: size,
        height: size,
        animationDuration: spinning ? `${spinSeconds}s` : undefined,
        filter: defeated ? undefined : `drop-shadow(0 0 ${Math.max(4, size / 12)}px ${bladeColor})`,
      }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <defs>
          <radialGradient id={`${id}-blade`}>
            <stop offset="40%" stopColor={mix(bladeColor, 255, 0.5)} />
            <stop offset="100%" stopColor={bladeColor} />
          </radialGradient>
          <linearGradient id={`${id}-disc`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={mix(discColor, 255, 0.55)} />
            <stop offset="100%" stopColor={mix(discColor, 0, 0.3)} />
          </linearGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <radialGradient id={`${id}-tip`}>
            <stop offset="20%" stopColor={mix(tipColor, 255, 0.45)} />
            <stop offset="100%" stopColor={mix(tipColor, 0, 0.15)} />
          </radialGradient>
        </defs>
        {/* Outer blade layer */}
        <polygon
          points={bladePoints(teeth, 48, 36)}
          fill={`url(#${id}-blade)`}
          stroke={mix(bladeColor, 0, 0.3)}
          strokeWidth="1"
        />
        {/* Second blade layer, rotated for a serrated double-blade look */}
        <polygon
          points={bladePoints(teeth, 43, 33)}
          fill={mix(bladeColor, 0, 0.3)}
          opacity="0.85"
          transform={`rotate(${180 / teeth} 50 50)`}
        />
        {/* Metallic rim */}
        <circle cx="50" cy="50" r="29" fill={`url(#${id}-rim)`} />
        {/* Forge disc */}
        <circle cx="50" cy="50" r="25" fill={`url(#${id}-disc)`} stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
        {[0, 60, 120, 180, 240, 300].map(deg => {
          const r = ((deg + 30) * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={50 + 19.5 * Math.cos(r)}
              cy={50 + 19.5 * Math.sin(r)}
              r="2.2"
              fill="rgba(0,0,0,0.35)"
            />
          );
        })}
        {/* Performance tip */}
        <circle cx="50" cy="50" r="12" fill={`url(#${id}-tip)`} stroke="rgba(0,0,0,0.3)" strokeWidth="0.8" />
        {motif ? (
          <text x="50" y="55" textAnchor="middle" fontSize="13">{motif}</text>
        ) : (
          <circle cx="46" cy="46" r="3.5" fill="rgba(255,255,255,0.65)" />
        )}
      </svg>
    </div>
  );
};
