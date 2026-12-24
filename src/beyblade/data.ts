export type BeySlot = 'blade' | 'disc' | 'tip';

export interface BeyPart {
  id: string;
  name: string;
  slot: BeySlot;
  power: number;
  price: number; // 0 = starter part, owned from the start
  color: string;
  motif: string; // emoji stamped on the part artwork
  teeth?: number; // blade shape (blades only)
}

export interface BeyOpponent {
  id: string;
  name: string;
  emoji: string;
  power: number;
  color: string;
  catchphrase: string;
  defeatLine: string;
  // Extra unlock condition: total Bey Points earned (lifetime, not current balance)
  requiresEarned?: number;
}

export const BEY_START_POINTS = 300;
export const BEY_WIN_POINTS = 50;
export const BEY_LOSS_POINTS = 20;

export const SLOT_INFO: Record<BeySlot, { label: string; stat: string; emoji: string }> = {
  blade: { label: 'Energy Blade', stat: 'Attack', emoji: '⚔️' },
  disc: { label: 'Forge Disc', stat: 'Defense', emoji: '🛡️' },
  tip: { label: 'Performance Tip', stat: 'Stamina', emoji: '🌀' },
};

export const STARTER_PARTS = {
  blade: 'blade-flame',
  disc: 'disc-light',
  tip: 'tip-point',
};

export const beyParts: BeyPart[] = [
  // Energy Blades (Attack)
  { id: 'blade-flame', name: 'Flame Fang', slot: 'blade', power: 3, price: 0, color: '#ef4444', motif: '🔥', teeth: 10 },
  { id: 'blade-storm', name: 'Storm Tiger', slot: 'blade', power: 5, price: 100, color: '#f97316', motif: '🐯', teeth: 12 },
  { id: 'blade-thunder', name: 'Thunder Drake', slot: 'blade', power: 7, price: 180, color: '#eab308', motif: '⚡', teeth: 8 },
  { id: 'blade-galaxy', name: 'Galaxy Phoenix', slot: 'blade', power: 9, price: 300, color: '#8b5cf6', motif: '🦅', teeth: 14 },
  { id: 'blade-infinity', name: 'Infinity King', slot: 'blade', power: 11, price: 450, color: '#06b6d4', motif: '👑', teeth: 16 },
  { id: 'blade-omega', name: 'Omega Dragon', slot: 'blade', power: 14, price: 600, color: '#f43f5e', motif: '🐉', teeth: 18 },
  // Forge Discs (Defense)
  { id: 'disc-light', name: 'Light Disc', slot: 'disc', power: 2, price: 0, color: '#9ca3af', motif: '🪶' },
  { id: 'disc-iron', name: 'Iron Disc', slot: 'disc', power: 4, price: 80, color: '#6b7280', motif: '⚙️' },
  { id: 'disc-titan', name: 'Titan Disc', slot: 'disc', power: 6, price: 150, color: '#475569', motif: '🛡️' },
  { id: 'disc-meteor', name: 'Meteor Disc', slot: 'disc', power: 8, price: 280, color: '#1e293b', motif: '☄️' },
  { id: 'disc-cosmic', name: 'Cosmic Disc', slot: 'disc', power: 11, price: 450, color: '#312e81', motif: '🌌' },
  // Performance Tips (Stamina)
  { id: 'tip-point', name: 'Point Tip', slot: 'tip', power: 2, price: 0, color: '#22c55e', motif: '📍' },
  { id: 'tip-rush', name: 'Rush Tip', slot: 'tip', power: 4, price: 80, color: '#10b981', motif: '💨' },
  { id: 'tip-orbit', name: 'Orbit Tip', slot: 'tip', power: 6, price: 150, color: '#3b82f6', motif: '🪐' },
  { id: 'tip-quantum', name: 'Quantum Tip', slot: 'tip', power: 8, price: 280, color: '#ec4899', motif: '💎' },
  { id: 'tip-nova', name: 'Nova Tip', slot: 'tip', power: 11, price: 450, color: '#f59e0b', motif: '🌟' },
];

export const beyOpponents: BeyOpponent[] = [
  {
    id: 'rookie-robo', name: 'Rookie Robo', emoji: '🤖', power: 8, color: '#94a3b8',
    catchphrase: 'Beep boop! Let it rip!',
    defeatLine: 'System overload... you win!',
  },
  {
    id: 'windy-wolf', name: 'Windy Wolf', emoji: '🐺', power: 11, color: '#60a5fa',
    catchphrase: 'My spin howls like the wind!',
    defeatLine: 'Awoo... your spin is stronger!',
  },
  {
    id: 'captain-crab', name: 'Captain Crab', emoji: '🦀', power: 14, color: '#f87171',
    catchphrase: 'Snip snip! Your beyblade is mine!',
    defeatLine: 'Pinched by my own claws!',
  },
  {
    id: 'ninja-fox', name: 'Ninja Fox', emoji: '🦊', power: 17, color: '#fb923c',
    catchphrase: "You can't catch my shadow spin!",
    defeatLine: 'You saw through my tricks!',
  },
  {
    id: 'iron-knight', name: 'Iron Knight', emoji: '🛡️', power: 20, color: '#64748b',
    catchphrase: 'My defense is unbreakable!',
    defeatLine: 'My armor... it cracked!',
  },
  {
    id: 'spin-wizard', name: 'Spin Wizard', emoji: '🧙', power: 24, color: '#a78bfa',
    catchphrase: 'Abra-ca-SPIN!',
    defeatLine: 'My magic has run out...',
  },
  {
    id: 'dragon-master', name: 'Dragon Master', emoji: '🐉', power: 28, color: '#34d399',
    catchphrase: 'Feel the dragon storm!',
    defeatLine: 'The dragon bows to you!',
  },
  {
    id: 'galaxy-king', name: 'Galaxy King', emoji: '👑', power: 32, color: '#fbbf24',
    catchphrase: 'No one defeats the king of the galaxy!',
    defeatLine: 'The galaxy has a new champion!',
  },
  {
    id: 'pirate-shark', name: 'Captain Shark', emoji: '🦈', power: 35, color: '#0ea5e9',
    catchphrase: 'Yarr! Your beyblade walks the plank!',
    defeatLine: 'Blub blub... I am sunk!',
  },
  {
    id: 'frost-yeti', name: 'Frost Yeti', emoji: '❄️', power: 38, color: '#38bdf8',
    catchphrase: 'Freeze! My ice spin never melts!',
    defeatLine: 'Brrr... I am melting away!',
  },
  {
    id: 'robo-rex', name: 'Robo Rex', emoji: '🦖', power: 42, color: '#84cc16',
    catchphrase: 'ROAR! Time for extinction!',
    defeatLine: 'Error... dino down...',
  },
  {
    id: 'moon-queen', name: 'Moon Queen', emoji: '🌙', power: 46, color: '#c084fc',
    catchphrase: 'The moonlight bends to my spin!',
    defeatLine: 'My crescent... eclipsed!',
  },
  {
    id: 'zeus', name: 'Zeus', emoji: '⚡', power: 52, color: '#facc15',
    catchphrase: 'Mortal! Face the thunder of Olympus!',
    defeatLine: 'By the gods... you are the true champion!',
    requiresEarned: 2000,
  },
];

// Question difficulty grows with how far along the path the opponent is:
// bigger numbers and, later, longer equations.
export const questionConfig = (
  tier: number,
  baseRange: [number, number],
): { range: [number, number]; equationLength: 2 | 3 | 4 } => ({
  range: [baseRange[0], baseRange[1] + tier * 2],
  equationLength: tier >= 10 ? 4 : tier >= 5 ? 3 : 2,
});

export const isBeyOpponentUnlocked = (
  index: number,
  defeatedIds: string[],
  totalEarned: number,
): boolean => {
  const opponent = beyOpponents[index];
  if (!opponent) return false;
  if (opponent.requiresEarned && totalEarned < opponent.requiresEarned) return false;
  return index === 0 || defeatedIds.includes(beyOpponents[index - 1].id);
};

export const getBeyPart = (id: string): BeyPart | undefined =>
  beyParts.find(p => p.id === id);

export const partsPower = (partIds: string[]): number =>
  partIds.reduce((sum, id) => sum + (getBeyPart(id)?.power ?? 0), 0);
