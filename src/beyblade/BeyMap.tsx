import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { BeyTop } from './BeyTop';
import { beyOpponents, isBeyOpponentUnlocked, getBeyPart, partsPower, BeyOpponent } from './data';
import { BeyEquipped } from '@/hooks/useGameState';
import { ArrowLeft, Lock, Wrench, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import './bey.css';

interface BeyMapProps {
  beyPoints: number;
  beyPointsEarned: number;
  defeatedBeyOpponents: string[];
  equippedBeyParts: BeyEquipped;
  onSelectOpponent: (opponent: BeyOpponent) => void;
  onOpenWorkshop: () => void;
  onBack: () => void;
}

// Map canvas is 100 wide x 200 tall (viewBox units).
// Bottom: tropical island. Middle: open sea + snowy Shadow Isle. Top: Olympus.
const MAP_H = 200;

// Node positions in viewBox units, in beyOpponents order
const NODE_POS: Record<string, { x: number; y: number }> = {
  'rookie-robo': { x: 20, y: 178 },
  'windy-wolf': { x: 46, y: 169 },
  'captain-crab': { x: 76, y: 174 },
  'ninja-fox': { x: 83, y: 148 },
  'iron-knight': { x: 58, y: 137 },
  'spin-wizard': { x: 26, y: 129 },
  'dragon-master': { x: 38, y: 107 },
  'galaxy-king': { x: 69, y: 99 },
  'pirate-shark': { x: 50, y: 84 },
  'frost-yeti': { x: 26, y: 54 },
  'robo-rex': { x: 56, y: 47 },
  'moon-queen': { x: 74, y: 36 },
  'zeus': { x: 50, y: 12 },
};

const DECOR: { emoji: string; x: number; y: number; size: number }[] = [
  { emoji: '🌊', x: 7, y: 194, size: 20 },
  { emoji: '🌊', x: 93, y: 188, size: 18 },
  { emoji: '🌊', x: 10, y: 115, size: 16 },
  { emoji: '🌊', x: 90, y: 76, size: 16 },
  { emoji: '🌴', x: 8, y: 170, size: 26 },
  { emoji: '🌴', x: 33, y: 186, size: 22 },
  { emoji: '⛵', x: 14, y: 88, size: 20 },
  { emoji: '🏴‍☠️', x: 59, y: 79, size: 18 },
  { emoji: '🌲', x: 86, y: 158, size: 22 },
  { emoji: '🌲', x: 68, y: 154, size: 18 },
  { emoji: '🏰', x: 46, y: 132, size: 26 },
  { emoji: '🔮', x: 18, y: 136, size: 20 },
  { emoji: '🌋', x: 25, y: 100, size: 30 },
  { emoji: '🏯', x: 78, y: 96, size: 24 },
  { emoji: '⛄', x: 14, y: 48, size: 22 },
  { emoji: '🏔️', x: 44, y: 31, size: 26 },
  { emoji: '⭐', x: 88, y: 28, size: 16 },
  { emoji: '☁️', x: 26, y: 10, size: 24 },
  { emoji: '☁️', x: 74, y: 8, size: 22 },
  { emoji: '☁️', x: 38, y: 19, size: 18 },
];

export const BeyMap = ({
  beyPoints,
  beyPointsEarned,
  defeatedBeyOpponents,
  equippedBeyParts,
  onSelectOpponent,
  onOpenWorkshop,
  onBack,
}: BeyMapProps) => {
  const [selected, setSelected] = useState<BeyOpponent | null>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const bladePart = getBeyPart(equippedBeyParts.blade);
  const bladeColor = bladePart?.color ?? '#ef4444';
  const discColor = getBeyPart(equippedBeyParts.disc)?.color ?? '#9ca3af';
  const tipColor = getBeyPart(equippedBeyParts.tip)?.color ?? '#22c55e';
  const myPower = partsPower([equippedBeyParts.blade, equippedBeyParts.disc, equippedBeyParts.tip]);

  // Player stands at the first unlocked-but-not-beaten spot
  let currentIdx = beyOpponents.findIndex(
    (o, i) => isBeyOpponentUnlocked(i, defeatedBeyOpponents, beyPointsEarned) && !defeatedBeyOpponents.includes(o.id),
  );
  if (currentIdx === -1) currentIdx = beyOpponents.length - 1;
  const playerPos = NODE_POS[beyOpponents[currentIdx].id];

  // The map is taller than the screen — start with the player in view
  useEffect(() => {
    markerRef.current?.scrollIntoView({ block: 'center' });
  }, []);

  const selectedIdx = selected ? beyOpponents.findIndex(o => o.id === selected.id) : -1;
  const selectedUnlocked = selected
    ? isBeyOpponentUnlocked(selectedIdx, defeatedBeyOpponents, beyPointsEarned)
    : false;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-cyan-600 to-blue-900 text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/10">
          <ArrowLeft />
        </Button>
        <h1 className="font-black text-xl drop-shadow">🏝️ Bey Island</h1>
        <div className="flex items-center gap-2">
          <div className="bg-black/30 rounded-full px-3 py-1.5 font-black flex items-center gap-1 text-sm">
            <Zap className="w-4 h-4 text-yellow-400" /> {beyPoints}
          </div>
          <Button
            size="sm"
            aria-label="Workshop"
            className="bg-cyan-700 hover:bg-cyan-600 rounded-full"
            onClick={onOpenWorkshop}
          >
            <Wrench className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* The world (aspect ratio must match the viewBox so node % positions line up) */}
      <div className="relative w-full max-w-md mx-auto" style={{ aspectRatio: `100 / ${MAP_H}` }}>
        <svg viewBox={`0 0 100 ${MAP_H}`} className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="bey-land">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </radialGradient>
            <radialGradient id="bey-land2">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#22c55e" />
            </radialGradient>
          </defs>
          {/* Tropical island: sand rim, then overlapping grass blobs */}
          <ellipse cx="50" cy="174" rx="46" ry="24" fill="#fde68a" />
          <ellipse cx="48" cy="168" rx="42" ry="22" fill="url(#bey-land)" />
          <ellipse cx="58" cy="148" rx="36" ry="20" fill="url(#bey-land2)" />
          <ellipse cx="40" cy="140" rx="30" ry="18" fill="url(#bey-land)" />
          <ellipse cx="52" cy="122" rx="34" ry="18" fill="url(#bey-land2)" />
          <ellipse cx="44" cy="108" rx="24" ry="13" fill="#65a30d" />
          <ellipse cx="66" cy="102" rx="20" ry="12" fill="#4d7c0f" />
          {/* Volcano rock */}
          <ellipse cx="33" cy="105" rx="15" ry="9" fill="#57534e" />
          <ellipse cx="33" cy="101" rx="6" ry="3" fill="#f97316" opacity="0.9" />
          {/* Pirate raft in the open sea */}
          <ellipse cx="50" cy="87" rx="11" ry="4" fill="#92400e" stroke="#78350f" strokeWidth="0.8" />
          {/* Snowy Shadow Isle */}
          <ellipse cx="50" cy="56" rx="40" ry="21" fill="#64748b" />
          <ellipse cx="50" cy="52" rx="38" ry="20" fill="#e2e8f0" />
          <ellipse cx="38" cy="42" rx="24" ry="13" fill="#f8fafc" />
          <ellipse cx="64" cy="38" rx="20" ry="11" fill="#cbd5e1" />
          {/* Olympus floating island */}
          <ellipse cx="50" cy="15" rx="17" ry="6" fill="#e0e7ff" opacity="0.95" />
          <ellipse cx="50" cy="13" rx="13" ry="4" fill="#fef9c3" />
          {/* Trail */}
          <polyline
            points={beyOpponents.map(o => `${NODE_POS[o.id].x},${NODE_POS[o.id].y}`).join(' ')}
            fill="none"
            stroke="#fff"
            strokeWidth="1.3"
            strokeDasharray="2.6 2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>

        {/* Decorations */}
        {DECOR.map((d, i) => (
          <span
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none drop-shadow"
            style={{ left: `${d.x}%`, top: `${(d.y / MAP_H) * 100}%`, fontSize: d.size }}
          >
            {d.emoji}
          </span>
        ))}

        {/* Opponent nodes */}
        {beyOpponents.map((opponent, i) => {
          const unlocked = isBeyOpponentUnlocked(i, defeatedBeyOpponents, beyPointsEarned);
          const defeated = defeatedBeyOpponents.includes(opponent.id);
          const pos = NODE_POS[opponent.id];
          return (
            <button
              key={opponent.id}
              aria-label={opponent.name}
              onClick={() => setSelected(opponent)}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 text-2xl',
                'flex items-center justify-center transition-transform hover:scale-110 active:scale-95',
                unlocked ? 'bg-white/90 border-white' : 'bg-black/40 border-white/30',
                defeated && 'border-yellow-400',
              )}
              style={{
                left: `${pos.x}%`,
                top: `${(pos.y / MAP_H) * 100}%`,
                boxShadow: unlocked ? `0 0 14px ${opponent.color}` : undefined,
              }}
            >
              {unlocked ? opponent.emoji : <Lock className="w-5 h-5 text-white/70" />}
              {defeated && <span className="absolute -top-1.5 -right-1.5 text-sm">🏆</span>}
            </button>
          );
        })}

        {/* Player marker */}
        <div
          ref={markerRef}
          className="absolute pointer-events-none transition-all duration-700 flex flex-col items-center"
          style={{
            left: `${playerPos.x}%`,
            top: `${(playerPos.y / MAP_H) * 100}%`,
            transform: 'translate(-130%, -80%)',
          }}
        >
          <div className="bey-float">
            <BeyTop
              bladeColor={bladeColor}
              discColor={discColor}
              tipColor={tipColor}
              teeth={bladePart?.teeth ?? 12}
              size={34}
              spinning
              spinSeconds={2}
            />
          </div>
          <span className="text-[10px] font-black bg-black/50 rounded-full px-1.5 mt-0.5">YOU</span>
        </div>
      </div>

      {/* Challenge card */}
      {selected && (
        <div className="fixed bottom-4 inset-x-4 max-w-md mx-auto bg-slate-900/95 border border-white/20 rounded-3xl p-4 bey-pop shadow-2xl">
          <button
            aria-label="Close"
            className="absolute top-3 right-3 text-white/60 hover:text-white"
            onClick={() => setSelected(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-4xl shrink-0"
              style={{
                background: `radial-gradient(circle, ${selected.color}55, transparent)`,
                boxShadow: selectedUnlocked ? `0 0 14px ${selected.color}` : undefined,
              }}
            >
              {selectedUnlocked ? selected.emoji : '❓'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-lg">{selectedUnlocked ? selected.name : '???'}</div>
              <div className="text-sm text-white/70">⚡ {selected.power} vs your {myPower}</div>
              {!selectedUnlocked && (
                <div className="text-xs text-yellow-300 mt-1">
                  {selected.requiresEarned && beyPointsEarned < selected.requiresEarned
                    ? `⚡ Earn 2000 BP in total! (${Math.min(beyPointsEarned, selected.requiresEarned)}/${selected.requiresEarned})`
                    : '🔒 Beat the previous blader first!'}
                </div>
              )}
            </div>
            {selectedUnlocked && (
              <Button
                size="lg"
                className={cn(
                  'font-black',
                  selected.requiresEarned
                    ? 'bg-yellow-500 hover:bg-yellow-400 text-black'
                    : 'bg-red-600 hover:bg-red-500',
                )}
                onClick={() => onSelectOpponent(selected)}
              >
                {defeatedBeyOpponents.includes(selected.id) ? '🔄 Rematch' : '⚔️ Battle!'}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
