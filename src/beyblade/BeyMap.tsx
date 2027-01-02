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
  beyStars: Record<string, number>;
  defeatedBeyOpponents: string[];
  equippedBeyParts: BeyEquipped;
  onSelectOpponent: (opponent: BeyOpponent) => void;
  onOpenWorkshop: () => void;
  onBack: () => void;
}

// Map canvas is 100 wide x 1680 tall (viewBox units). The original world uses
// y 0..340 (tropical island up to Olympus); everything beyond Zeus uses
// negative y up to -SKY: Storm Clouds → Rainbow Kingdom → Outer Space →
// Cyber Planet → Chaos Realm → Crystal Caverns → Dino Dimension →
// Spooky Hollow → Realm of Legends → Coral Abyss → Jungle of Giants →
// Frozen Fortress → Circus of Chaos → Gear Works → Dream Dungeon →
// Mirror Maze → Eternity Throne.
const SKY = 1340;
const MAP_H = 340 + SKY;
// viewBox y → CSS top % for absolutely-positioned overlays
const yPct = (y: number) => ((y + SKY) / MAP_H) * 100;

// Node positions in viewBox units, in beyOpponents order
const NODE_POS: Record<string, { x: number; y: number }> = {
  'rookie-robo': { x: 20, y: 318 },
  'windy-wolf': { x: 46, y: 309 },
  'captain-crab': { x: 76, y: 314 },
  'ninja-fox': { x: 83, y: 288 },
  'iron-knight': { x: 58, y: 277 },
  'spin-wizard': { x: 26, y: 269 },
  'dragon-master': { x: 38, y: 247 },
  'galaxy-king': { x: 69, y: 239 },
  'pirate-shark': { x: 50, y: 224 },
  'frost-yeti': { x: 26, y: 194 },
  'robo-rex': { x: 56, y: 187 },
  'moon-queen': { x: 74, y: 176 },
  'sand-scorpion': { x: 24, y: 156 },
  'desert-genie': { x: 52, y: 146 },
  'pharaoh-cobra': { x: 76, y: 140 },
  'alien-ace': { x: 30, y: 106 },
  'shadow-lord': { x: 70, y: 96 },
  'gummy-bear': { x: 26, y: 64 },
  'lollipop-master': { x: 52, y: 54 },
  'choco-champ': { x: 76, y: 46 },
  'zeus': { x: 50, y: 12 },
  // Sky World (negative y = above Olympus)
  'storm-eagle': { x: 24, y: -8 },
  'thunder-giant': { x: 56, y: -20 },
  'cloud-ninja': { x: 80, y: -34 },
  'tornado-twins': { x: 48, y: -48 },
  'lightning-lion': { x: 22, y: -62 },
  'rainbow-unicorn': { x: 40, y: -80 },
  'star-fairy': { x: 70, y: -90 },
  'sunbeam-knight': { x: 50, y: -106 },
  'aurora-angel': { x: 24, y: -118 },
  'prism-dragon': { x: 62, y: -132 },
  'astro-ape': { x: 80, y: -150 },
  'meteor-monster': { x: 52, y: -162 },
  'saturn-samurai': { x: 26, y: -176 },
  'rocket-rabbit': { x: 48, y: -192 },
  'black-hole-baron': { x: 74, y: -204 },
  'laser-lizard': { x: 56, y: -222 },
  'pixel-phantom': { x: 28, y: -234 },
  'mega-mantis': { x: 46, y: -250 },
  'chrome-crusher': { x: 72, y: -262 },
  'virus-king': { x: 50, y: -278 },
  'comet-queen': { x: 26, y: -296 },
  'galaxy-ghost': { x: 56, y: -310 },
  'cosmo-kraken': { x: 78, y: -324 },
  'oni-emperor': { x: 50, y: -342 },
  'chaos-dragon-god': { x: 50, y: -372 },
  // Lost Realms (beyond Chaos)
  'gem-golem': { x: 26, y: -392 },
  'cave-bat': { x: 60, y: -402 },
  'mushroom-monk': { x: 80, y: -416 },
  'crystal-seer': { x: 48, y: -428 },
  'geode-giant': { x: 24, y: -442 },
  'bronto-bruiser': { x: 46, y: -464 },
  'croco-crusher': { x: 76, y: -476 },
  'bone-baron': { x: 50, y: -490 },
  'ptero-pilot': { x: 24, y: -502 },
  'volcano-rex': { x: 56, y: -514 },
  'ghost-captain': { x: 78, y: -534 },
  'pumpkin-prince': { x: 48, y: -546 },
  'vampire-viper': { x: 22, y: -558 },
  'zombie-zebra': { x: 46, y: -572 },
  'skeleton-samurai': { x: 72, y: -584 },
  'mer-king': { x: 50, y: -604 },
  'flame-phoenix': { x: 24, y: -618 },
  'trident-titan': { x: 70, y: -630 },
  'infinity-knight': { x: 46, y: -644 },
  'omega-overlord': { x: 50, y: -682 },
  // Upside-Down Worlds (beyond Omega)
  'dolphin-dasher': { x: 26, y: -722 },
  'puffer-puncher': { x: 58, y: -734 },
  'squid-squire': { x: 78, y: -748 },
  'whale-warlord': { x: 46, y: -762 },
  'lobster-legend': { x: 24, y: -776 },
  'monkey-mischief': { x: 48, y: -800 },
  'giraffe-general': { x: 76, y: -812 },
  'rhino-rampage': { x: 50, y: -826 },
  'panther-prowler': { x: 24, y: -838 },
  'elephant-emperor': { x: 56, y: -852 },
  'penguin-punisher': { x: 78, y: -878 },
  'snowman-sniper': { x: 48, y: -890 },
  'elk-enforcer': { x: 22, y: -902 },
  'ice-golem': { x: 46, y: -916 },
  'polar-paladin': { x: 72, y: -930 },
  'juggler-jinx': { x: 50, y: -956 },
  'clown-crusher': { x: 24, y: -968 },
  'magician-max': { x: 70, y: -980 },
  'puppet-master': { x: 46, y: -994 },
  'ringmaster': { x: 26, y: -1008 },
  'wrench-wrecker': { x: 56, y: -1034 },
  'magnet-menace': { x: 78, y: -1046 },
  'spring-spinner': { x: 48, y: -1060 },
  'bolt-bruiser': { x: 22, y: -1072 },
  'gear-golem': { x: 52, y: -1086 },
  'sleep-walker': { x: 76, y: -1112 },
  'nightmare-knight': { x: 48, y: -1124 },
  'snooze-sorcerer': { x: 24, y: -1136 },
  'dream-eater': { x: 50, y: -1150 },
  'star-bandit': { x: 74, y: -1164 },
  'mirror-mimic': { x: 48, y: -1190 },
  'puzzle-phantom': { x: 22, y: -1202 },
  'dice-duke': { x: 56, y: -1216 },
  'joker-jack': { x: 78, y: -1228 },
  'chess-champion': { x: 48, y: -1242 },
  'time-titan': { x: 26, y: -1268 },
  'swan-sovereign': { x: 60, y: -1280 },
  'elf-eternal': { x: 78, y: -1294 },
  'crown-prince': { x: 46, y: -1306 },
  'eternity-emperor': { x: 50, y: -1330 },
};

const DECOR: { emoji: string; x: number; y: number; size: number }[] = [
  { emoji: '🌊', x: 7, y: 334, size: 20 },
  { emoji: '🌊', x: 93, y: 328, size: 18 },
  { emoji: '🌊', x: 10, y: 255, size: 16 },
  { emoji: '🌊', x: 90, y: 216, size: 16 },
  { emoji: '🌴', x: 8, y: 310, size: 26 },
  { emoji: '🌴', x: 33, y: 326, size: 22 },
  { emoji: '⛵', x: 14, y: 228, size: 20 },
  { emoji: '🏴‍☠️', x: 59, y: 219, size: 18 },
  { emoji: '🌲', x: 86, y: 298, size: 22 },
  { emoji: '🌲', x: 68, y: 294, size: 18 },
  { emoji: '🏰', x: 46, y: 272, size: 26 },
  { emoji: '🔮', x: 18, y: 276, size: 20 },
  { emoji: '🌋', x: 25, y: 240, size: 30 },
  { emoji: '🏯', x: 78, y: 236, size: 24 },
  { emoji: '⛄', x: 14, y: 188, size: 22 },
  { emoji: '🏔️', x: 44, y: 171, size: 26 },
  { emoji: '🐪', x: 38, y: 155, size: 22 },
  { emoji: '🌵', x: 12, y: 148, size: 20 },
  { emoji: '🏺', x: 64, y: 154, size: 18 },
  { emoji: '🪐', x: 50, y: 90, size: 22 },
  { emoji: '🌠', x: 12, y: 100, size: 20 },
  { emoji: '⭐', x: 88, y: 106, size: 16 },
  { emoji: '⭐', x: 20, y: 84, size: 14 },
  { emoji: '🍭', x: 12, y: 58, size: 22 },
  { emoji: '🍬', x: 88, y: 56, size: 18 },
  { emoji: '🧁', x: 40, y: 70, size: 20 },
  { emoji: '🍩', x: 66, y: 68, size: 18 },
  { emoji: '☁️', x: 26, y: 10, size: 24 },
  { emoji: '☁️', x: 74, y: 8, size: 22 },
  { emoji: '☁️', x: 38, y: 19, size: 18 },
  // Sky World
  { emoji: '⚡', x: 34, y: -22, size: 20 },
  { emoji: '🌩️', x: 12, y: -44, size: 22 },
  { emoji: '☁️', x: 86, y: -16, size: 22 },
  { emoji: '🌈', x: 50, y: -94, size: 30 },
  { emoji: '🏰', x: 14, y: -104, size: 22 },
  { emoji: '✨', x: 82, y: -116, size: 18 },
  { emoji: '🛸', x: 14, y: -158, size: 22 },
  { emoji: '🌍', x: 86, y: -170, size: 20 },
  { emoji: '☄️', x: 40, y: -206, size: 18 },
  { emoji: '⭐', x: 14, y: -214, size: 14 },
  { emoji: '🛰️', x: 82, y: -240, size: 20 },
  { emoji: '💡', x: 16, y: -266, size: 16 },
  { emoji: '🌟', x: 84, y: -290, size: 16 },
  { emoji: '💫', x: 18, y: -302, size: 18 },
  { emoji: '🐉', x: 26, y: -360, size: 24 },
  { emoji: '👑', x: 72, y: -364, size: 20 },
  // Crystal Caverns
  { emoji: '💎', x: 12, y: -400, size: 18 },
  { emoji: '⛏️', x: 86, y: -430, size: 18 },
  { emoji: '✨', x: 68, y: -446, size: 16 },
  // Dino Dimension
  { emoji: '🦴', x: 14, y: -470, size: 18 },
  { emoji: '🌴', x: 84, y: -494, size: 22 },
  { emoji: '🥚', x: 78, y: -510, size: 16 },
  { emoji: '🌋', x: 12, y: -516, size: 24 },
  // Spooky Hollow
  { emoji: '🕸️', x: 14, y: -538, size: 18 },
  { emoji: '🪦', x: 24, y: -580, size: 18 },
  { emoji: '🕯️', x: 82, y: -568, size: 16 },
  // Realm of Legends
  { emoji: '🏛️', x: 16, y: -608, size: 20 },
  { emoji: '🌊', x: 82, y: -614, size: 18 },
  { emoji: '⚡', x: 22, y: -652, size: 16 },
  { emoji: '🌟', x: 78, y: -648, size: 16 },
  { emoji: '🏆', x: 50, y: -704, size: 22 },
  // Coral Abyss
  { emoji: '🐚', x: 14, y: -730, size: 16 },
  { emoji: '🌊', x: 84, y: -742, size: 18 },
  { emoji: '⚓', x: 16, y: -766, size: 18 },
  // Jungle of Giants
  { emoji: '🍌', x: 14, y: -806, size: 16 },
  { emoji: '🌴', x: 84, y: -830, size: 22 },
  { emoji: '🦜', x: 16, y: -846, size: 18 },
  // Frozen Fortress
  { emoji: '🏔️', x: 86, y: -900, size: 22 },
  { emoji: '❄️', x: 14, y: -886, size: 16 },
  { emoji: '⛸️', x: 80, y: -924, size: 16 },
  // Circus of Chaos
  { emoji: '🎈', x: 14, y: -962, size: 18 },
  { emoji: '🎟️', x: 82, y: -1000, size: 16 },
  { emoji: '🎠', x: 18, y: -1000, size: 20 },
  // Gear Works
  { emoji: '🔋', x: 16, y: -1040, size: 16 },
  { emoji: '🔨', x: 84, y: -1066, size: 16 },
  { emoji: '💡', x: 18, y: -1082, size: 14 },
  // Dream Dungeon
  { emoji: '🌜', x: 84, y: -1130, size: 18 },
  { emoji: '💭', x: 16, y: -1122, size: 18 },
  { emoji: '🌟', x: 80, y: -1156, size: 14 },
  // Mirror Maze
  { emoji: '🔷', x: 16, y: -1196, size: 16 },
  { emoji: '✨', x: 82, y: -1210, size: 16 },
  { emoji: '🔶', x: 20, y: -1238, size: 16 },
  // Eternity Throne
  { emoji: '🏛️', x: 14, y: -1274, size: 20 },
  { emoji: '🕊️', x: 84, y: -1268, size: 16 },
  { emoji: '✨', x: 72, y: -1318, size: 16 },
  { emoji: '👑', x: 28, y: -1326, size: 18 },
];

export const BeyMap = ({
  beyPoints,
  beyPointsEarned,
  beyStars,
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
    <div className="min-h-screen bg-gradient-to-b from-black via-sky-500 to-blue-900 text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/10">
          <ArrowLeft />
        </Button>
        <h1 className="font-black text-xl drop-shadow">🏝️ Bey Island</h1>
        <div className="flex items-center gap-2">
          <div className="bg-black/30 rounded-full px-3 py-1.5 font-black flex items-center gap-1 text-sm">
            ⭐ {Object.values(beyStars).reduce((a, b) => a + b, 0)}/{beyOpponents.length * 3}
          </div>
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
        <svg viewBox={`0 ${-SKY} 100 ${MAP_H}`} className="absolute inset-0 w-full h-full">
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
          <ellipse cx="50" cy="314" rx="46" ry="24" fill="#fde68a" />
          <ellipse cx="48" cy="308" rx="42" ry="22" fill="url(#bey-land)" />
          <ellipse cx="58" cy="288" rx="36" ry="20" fill="url(#bey-land2)" />
          <ellipse cx="40" cy="280" rx="30" ry="18" fill="url(#bey-land)" />
          <ellipse cx="52" cy="262" rx="34" ry="18" fill="url(#bey-land2)" />
          <ellipse cx="44" cy="248" rx="24" ry="13" fill="#65a30d" />
          <ellipse cx="66" cy="242" rx="20" ry="12" fill="#4d7c0f" />
          {/* Volcano rock */}
          <ellipse cx="33" cy="245" rx="15" ry="9" fill="#57534e" />
          <ellipse cx="33" cy="241" rx="6" ry="3" fill="#f97316" opacity="0.9" />
          {/* Pirate raft in the open sea */}
          <ellipse cx="50" cy="227" rx="11" ry="4" fill="#92400e" stroke="#78350f" strokeWidth="0.8" />
          {/* Snowy Shadow Isle */}
          <ellipse cx="50" cy="196" rx="40" ry="21" fill="#64748b" />
          <ellipse cx="50" cy="192" rx="38" ry="20" fill="#e2e8f0" />
          <ellipse cx="38" cy="182" rx="24" ry="13" fill="#f8fafc" />
          <ellipse cx="64" cy="178" rx="20" ry="11" fill="#cbd5e1" />
          {/* Desert island */}
          <ellipse cx="50" cy="151" rx="44" ry="17" fill="#b45309" />
          <ellipse cx="50" cy="148" rx="42" ry="16" fill="#fbbf24" />
          <ellipse cx="34" cy="138" rx="20" ry="9" fill="#fde68a" />
          <ellipse cx="68" cy="136" rx="18" ry="8" fill="#f59e0b" />
          {/* Night-sky platforms */}
          <ellipse cx="30" cy="110" rx="13" ry="4" fill="#334155" />
          <ellipse cx="70" cy="100" rx="13" ry="4" fill="#1e293b" />
          {/* Candy Clouds */}
          <ellipse cx="50" cy="62" rx="40" ry="14" fill="#f9a8d4" />
          <ellipse cx="30" cy="52" rx="18" ry="8" fill="#fbcfe8" />
          <ellipse cx="62" cy="48" rx="20" ry="9" fill="#f472b6" />
          {/* Olympus floating island */}
          <ellipse cx="50" cy="15" rx="17" ry="6" fill="#e0e7ff" opacity="0.95" />
          <ellipse cx="50" cy="13" rx="13" ry="4" fill="#fef9c3" />
          {/* Storm Clouds */}
          <ellipse cx="50" cy="-30" rx="44" ry="16" fill="#475569" />
          <ellipse cx="26" cy="-48" rx="24" ry="10" fill="#334155" />
          <ellipse cx="72" cy="-42" rx="22" ry="9" fill="#64748b" />
          {/* Rainbow Kingdom */}
          <ellipse cx="50" cy="-104" rx="42" ry="15" fill="#fef3c7" />
          <ellipse cx="28" cy="-118" rx="14" ry="5" fill="#fde68a" />
          <ellipse cx="66" cy="-130" rx="16" ry="6" fill="#fbcfe8" />
          {/* Outer Space planets */}
          <circle cx="26" cy="-176" r="9" fill="#f97316" />
          <ellipse cx="26" cy="-176" rx="15" ry="4" fill="none" stroke="#fde68a" strokeWidth="1" />
          <circle cx="74" cy="-204" r="7" fill="#8b5cf6" />
          <circle cx="52" cy="-162" r="6" fill="#475569" />
          <circle cx="48" cy="-192" r="5" fill="#0ea5e9" />
          {/* Cyber Planet platforms */}
          <ellipse cx="50" cy="-250" rx="40" ry="14" fill="#0f172a" stroke="#22d3ee" strokeWidth="0.8" />
          <ellipse cx="28" cy="-234" rx="14" ry="5" fill="#1e293b" stroke="#22d3ee" strokeWidth="0.6" />
          <ellipse cx="72" cy="-262" rx="14" ry="5" fill="#1e293b" stroke="#a3e635" strokeWidth="0.6" />
          {/* Chaos Realm */}
          <ellipse cx="50" cy="-355" rx="30" ry="11" fill="#581c87" />
          <ellipse cx="50" cy="-360" rx="24" ry="8" fill="#a21caf" />
          <ellipse cx="50" cy="-370" rx="16" ry="6" fill="#fbbf24" />
          {/* Crystal Caverns */}
          <ellipse cx="50" cy="-414" rx="42" ry="16" fill="#4c1d95" />
          <ellipse cx="30" cy="-436" rx="22" ry="10" fill="#6d28d9" />
          <ellipse cx="68" cy="-428" rx="20" ry="9" fill="#7c3aed" />
          <polygon points="18,-420 22,-444 26,-420" fill="#c4b5fd" opacity="0.9" />
          <polygon points="76,-438 80,-458 84,-438" fill="#a5f3fc" opacity="0.9" />
          {/* Dino Dimension */}
          <ellipse cx="50" cy="-486" rx="43" ry="16" fill="#14532d" />
          <ellipse cx="30" cy="-506" rx="22" ry="10" fill="#15803d" />
          <ellipse cx="66" cy="-512" rx="20" ry="9" fill="#16a34a" />
          {/* Spooky Hollow */}
          <ellipse cx="50" cy="-556" rx="42" ry="16" fill="#1e1b4b" />
          <ellipse cx="32" cy="-576" rx="22" ry="10" fill="#312e81" />
          <ellipse cx="68" cy="-584" rx="20" ry="9" fill="#3730a3" />
          <circle cx="86" cy="-598" r="5" fill="#fef9c3" opacity="0.8" />
          {/* Realm of Legends */}
          <ellipse cx="50" cy="-624" rx="40" ry="15" fill="#92400e" />
          <ellipse cx="34" cy="-642" rx="20" ry="9" fill="#d97706" />
          <ellipse cx="64" cy="-648" rx="18" ry="8" fill="#fbbf24" />
          {/* Omega throne */}
          <ellipse cx="50" cy="-684" rx="18" ry="7" fill="#f8fafc" opacity="0.95" />
          <ellipse cx="50" cy="-688" rx="12" ry="5" fill="#fde68a" />
          {/* Coral Abyss (upside-down ocean) */}
          <ellipse cx="50" cy="-744" rx="43" ry="17" fill="#0c4a6e" />
          <ellipse cx="30" cy="-764" rx="22" ry="10" fill="#0e7490" />
          <ellipse cx="68" cy="-756" rx="20" ry="9" fill="#06b6d4" />
          <circle cx="14" cy="-750" r="1.6" fill="#bae6fd" opacity="0.8" />
          <circle cx="88" cy="-768" r="1.2" fill="#bae6fd" opacity="0.8" />
          {/* Jungle of Giants */}
          <ellipse cx="50" cy="-820" rx="43" ry="17" fill="#14532d" />
          <ellipse cx="30" cy="-840" rx="22" ry="10" fill="#15803d" />
          <ellipse cx="66" cy="-846" rx="20" ry="9" fill="#22c55e" />
          {/* Frozen Fortress */}
          <ellipse cx="50" cy="-896" rx="43" ry="17" fill="#64748b" />
          <ellipse cx="50" cy="-900" rx="40" ry="15" fill="#e2e8f0" />
          <ellipse cx="32" cy="-916" rx="20" ry="9" fill="#f8fafc" />
          <ellipse cx="66" cy="-922" rx="18" ry="8" fill="#cbd5e1" />
          {/* Circus of Chaos */}
          <ellipse cx="50" cy="-972" rx="42" ry="16" fill="#b91c1c" />
          <ellipse cx="32" cy="-992" rx="22" ry="10" fill="#fecaca" />
          <ellipse cx="64" cy="-998" rx="20" ry="9" fill="#ef4444" />
          {/* Gear Works */}
          <ellipse cx="50" cy="-1048" rx="42" ry="16" fill="#1e293b" stroke="#f59e0b" strokeWidth="0.8" />
          <ellipse cx="30" cy="-1068" rx="20" ry="9" fill="#334155" stroke="#f59e0b" strokeWidth="0.6" />
          <ellipse cx="66" cy="-1076" rx="18" ry="8" fill="#334155" stroke="#fbbf24" strokeWidth="0.6" />
          {/* Dream Dungeon */}
          <ellipse cx="50" cy="-1126" rx="42" ry="16" fill="#4338ca" />
          <ellipse cx="32" cy="-1146" rx="22" ry="10" fill="#6d28d9" />
          <ellipse cx="66" cy="-1152" rx="20" ry="9" fill="#a78bfa" />
          {/* Mirror Maze */}
          <ellipse cx="50" cy="-1204" rx="42" ry="16" fill="#94a3b8" />
          <ellipse cx="50" cy="-1208" rx="38" ry="14" fill="#e2e8f0" stroke="#67e8f9" strokeWidth="0.8" />
          <ellipse cx="32" cy="-1226" rx="20" ry="9" fill="#f8fafc" stroke="#67e8f9" strokeWidth="0.6" />
          <ellipse cx="66" cy="-1232" rx="18" ry="8" fill="#cbd5e1" />
          {/* Eternity Throne */}
          <ellipse cx="50" cy="-1282" rx="40" ry="15" fill="#fde68a" />
          <ellipse cx="34" cy="-1300" rx="20" ry="9" fill="#fef3c7" />
          <ellipse cx="64" cy="-1304" rx="18" ry="8" fill="#fbbf24" />
          {/* Eternity throne platform */}
          <ellipse cx="50" cy="-1332" rx="18" ry="7" fill="#f8fafc" opacity="0.95" />
          <ellipse cx="50" cy="-1336" rx="12" ry="5" fill="#fde68a" />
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
            style={{ left: `${d.x}%`, top: `${yPct(d.y)}%`, fontSize: d.size }}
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
                'absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 text-3xl',
                'flex items-center justify-center transition-transform hover:scale-110 active:scale-95',
                unlocked ? 'bg-white/90 border-white' : 'bg-black/40 border-white/30',
                defeated && 'border-yellow-400',
              )}
              style={{
                left: `${pos.x}%`,
                top: `${yPct(pos.y)}%`,
                boxShadow: unlocked ? `0 0 14px ${opponent.color}` : undefined,
              }}
            >
              {unlocked ? (
                <span
                  className="bey-bob inline-block drop-shadow pointer-events-none"
                  style={{ animationDelay: `${(i % 5) * -0.45}s` }}
                >
                  {opponent.emoji}
                </span>
              ) : (
                <Lock className="w-5 h-5 text-white/70" />
              )}
              {defeated && <span className="absolute -top-1.5 -right-1.5 text-sm">🏆</span>}
              {(beyStars[opponent.id] ?? 0) > 0 && (
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap drop-shadow">
                  {'⭐'.repeat(beyStars[opponent.id])}
                </span>
              )}
            </button>
          );
        })}

        {/* Player marker */}
        <div
          ref={markerRef}
          className="absolute pointer-events-none transition-all duration-700 flex flex-col items-center"
          style={{
            left: `${playerPos.x}%`,
            top: `${yPct(playerPos.y)}%`,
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
              {selectedUnlocked ? (
                <span className="bey-float inline-block">{selected.emoji}</span>
              ) : (
                '❓'
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-lg">{selectedUnlocked ? selected.name : '???'}</div>
              <div className="text-sm text-white/70">⚡ {selected.power} vs your {myPower}</div>
              {!selectedUnlocked && (
                <div className="text-xs text-yellow-300 mt-1">
                  {selected.requiresEarned && beyPointsEarned < selected.requiresEarned
                    ? `⚡ Earn ${selected.requiresEarned} BP in total! (${Math.min(beyPointsEarned, selected.requiresEarned)}/${selected.requiresEarned})`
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
