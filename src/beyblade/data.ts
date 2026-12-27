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

// Confidence-first economy: losing never costs points, and stronger opponents
// pay more — for first victories AND for rematches — so farming the weakest
// enemy is always the worst-paying option and moving forward always pays best.
export const winPoints = (tier: number, firstTime: boolean): number =>
  firstTime ? 30 + tier * 5 : 10 + tier * 2;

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
  { id: 'blade-spark', name: 'Spark Pup', slot: 'blade', power: 4, price: 40, color: '#fbbf24', motif: '🐶', teeth: 9 },
  { id: 'blade-storm', name: 'Storm Tiger', slot: 'blade', power: 5, price: 100, color: '#f97316', motif: '🐯', teeth: 12 },
  { id: 'blade-thunder', name: 'Thunder Drake', slot: 'blade', power: 7, price: 180, color: '#eab308', motif: '⚡', teeth: 8 },
  { id: 'blade-shark', name: 'Wave Shark', slot: 'blade', power: 8, price: 240, color: '#0ea5e9', motif: '🦈', teeth: 13 },
  { id: 'blade-galaxy', name: 'Galaxy Phoenix', slot: 'blade', power: 9, price: 300, color: '#8b5cf6', motif: '🦅', teeth: 14 },
  { id: 'blade-infinity', name: 'Infinity King', slot: 'blade', power: 11, price: 450, color: '#06b6d4', motif: '👑', teeth: 16 },
  { id: 'blade-volcano', name: 'Volcano Rage', slot: 'blade', power: 12, price: 520, color: '#dc2626', motif: '🌋', teeth: 17 },
  { id: 'blade-omega', name: 'Omega Dragon', slot: 'blade', power: 14, price: 600, color: '#f43f5e', motif: '🐉', teeth: 18 },
  { id: 'blade-phantom', name: 'Phantom Reaper', slot: 'blade', power: 17, price: 800, color: '#6366f1', motif: '👻', teeth: 20 },
  { id: 'blade-eclipse', name: 'Dark Eclipse', slot: 'blade', power: 18, price: 950, color: '#334155', motif: '🌑', teeth: 21 },
  { id: 'blade-supernova', name: 'Supernova', slot: 'blade', power: 20, price: 1100, color: '#fb923c', motif: '☀️', teeth: 22 },
  { id: 'blade-zeus', name: 'Zeus Bolt', slot: 'blade', power: 23, price: 1500, color: '#facc15', motif: '⚡', teeth: 24 },
  // Forge Discs (Defense)
  { id: 'disc-light', name: 'Light Disc', slot: 'disc', power: 2, price: 0, color: '#9ca3af', motif: '🪶' },
  { id: 'disc-stone', name: 'Stone Disc', slot: 'disc', power: 3, price: 40, color: '#a8a29e', motif: '🪨' },
  { id: 'disc-iron', name: 'Iron Disc', slot: 'disc', power: 4, price: 80, color: '#6b7280', motif: '⚙️' },
  { id: 'disc-titan', name: 'Titan Disc', slot: 'disc', power: 6, price: 150, color: '#475569', motif: '🛡️' },
  { id: 'disc-dragon', name: 'Dragon Scale', slot: 'disc', power: 7, price: 210, color: '#16a34a', motif: '🐲' },
  { id: 'disc-meteor', name: 'Meteor Disc', slot: 'disc', power: 8, price: 280, color: '#1e293b', motif: '☄️' },
  { id: 'disc-cosmic', name: 'Cosmic Disc', slot: 'disc', power: 11, price: 450, color: '#312e81', motif: '🌌' },
  { id: 'disc-magnet', name: 'Magnet Disc', slot: 'disc', power: 12, price: 520, color: '#e11d48', motif: '🧲' },
  { id: 'disc-diamond', name: 'Diamond Disc', slot: 'disc', power: 14, price: 650, color: '#67e8f9', motif: '💠' },
  { id: 'disc-infinity', name: 'Infinity Disc', slot: 'disc', power: 17, price: 900, color: '#0f766e', motif: '♾️' },
  { id: 'disc-olympus', name: 'Olympus Disc', slot: 'disc', power: 20, price: 1500, color: '#fef08a', motif: '🏛️' },
  // Performance Tips (Stamina)
  { id: 'tip-point', name: 'Point Tip', slot: 'tip', power: 2, price: 0, color: '#22c55e', motif: '📍' },
  { id: 'tip-bounce', name: 'Bounce Tip', slot: 'tip', power: 3, price: 40, color: '#84cc16', motif: '🏀' },
  { id: 'tip-rush', name: 'Rush Tip', slot: 'tip', power: 4, price: 80, color: '#10b981', motif: '💨' },
  { id: 'tip-orbit', name: 'Orbit Tip', slot: 'tip', power: 6, price: 150, color: '#3b82f6', motif: '🪐' },
  { id: 'tip-drift', name: 'Drift Tip', slot: 'tip', power: 7, price: 210, color: '#14b8a6', motif: '🛹' },
  { id: 'tip-quantum', name: 'Quantum Tip', slot: 'tip', power: 8, price: 280, color: '#ec4899', motif: '💎' },
  { id: 'tip-nova', name: 'Nova Tip', slot: 'tip', power: 11, price: 450, color: '#f59e0b', motif: '🌟' },
  { id: 'tip-rocket', name: 'Rocket Tip', slot: 'tip', power: 12, price: 520, color: '#ef4444', motif: '🚀' },
  { id: 'tip-comet', name: 'Comet Tip', slot: 'tip', power: 14, price: 650, color: '#38bdf8', motif: '🌠' },
  { id: 'tip-storm', name: 'Storm Tip', slot: 'tip', power: 17, price: 900, color: '#8b5cf6', motif: '🌪️' },
  { id: 'tip-lightning', name: 'Lightning Tip', slot: 'tip', power: 20, price: 1500, color: '#facc15', motif: '🌩️' },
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
    id: 'sand-scorpion', name: 'Sand Scorpion', emoji: '🦂', power: 50, color: '#d97706',
    catchphrase: 'My stinger spins faster than the desert wind!',
    defeatLine: 'Ouch... stung by defeat!',
  },
  {
    id: 'desert-genie', name: 'Desert Genie', emoji: '🧞', power: 54, color: '#a855f7',
    catchphrase: 'No wish can save you now!',
    defeatLine: 'Back to my lamp I go...',
  },
  {
    id: 'pharaoh-cobra', name: 'Pharaoh Cobra', emoji: '🐍', power: 58, color: '#eab308',
    catchphrase: 'Bow before the golden cobra!',
    defeatLine: 'My dynasssty... is over!',
  },
  {
    id: 'alien-ace', name: 'Alien Ace', emoji: '👽', power: 63, color: '#22d3ee',
    catchphrase: 'Greetings, earthling! Prepare to be spun!',
    defeatLine: 'Returning to my mothership...',
  },
  {
    id: 'shadow-lord', name: 'Shadow Lord', emoji: '🦹', power: 68, color: '#7c3aed',
    catchphrase: 'The shadows devour your spin!',
    defeatLine: 'Nooo... the light wins!',
  },
  {
    id: 'gummy-bear', name: 'Gummy Bear', emoji: '🧸', power: 70, color: '#f472b6',
    catchphrase: 'Sweet spins are unbeatable!',
    defeatLine: 'I am all chewed up...',
  },
  {
    id: 'lollipop-master', name: 'Lollipop Master', emoji: '🍭', power: 74, color: '#fb7185',
    catchphrase: 'Taste the swirl of defeat!',
    defeatLine: 'My swirl... unswirled!',
  },
  {
    id: 'choco-champ', name: 'Choco Champ', emoji: '🍫', power: 78, color: '#92400e',
    catchphrase: 'I never crack under pressure!',
    defeatLine: 'I melted under the heat!',
  },
  {
    id: 'zeus', name: 'Zeus', emoji: '⚡', power: 85, color: '#facc15',
    catchphrase: 'Mortal! Face the thunder of Olympus!',
    defeatLine: 'By the gods... you are the true champion!',
    requiresEarned: 2000,
  },
  // === Beyond Olympus: the Sky World ===
  // Storm Clouds
  {
    id: 'storm-eagle', name: 'Storm Eagle', emoji: '🦅', power: 88, color: '#7dd3fc',
    catchphrase: 'I dive faster than lightning!',
    defeatLine: 'My wings... clipped!',
  },
  {
    id: 'thunder-giant', name: 'Thunder Giant', emoji: '🗿', power: 90, color: '#94a3b8',
    catchphrase: 'I am the fist of the storm!',
    defeatLine: 'The giant has fallen...',
  },
  {
    id: 'cloud-ninja', name: 'Cloud Ninja', emoji: '🥷', power: 92, color: '#cbd5e1',
    catchphrase: 'You cannot hit what you cannot see!',
    defeatLine: 'Vanished... in defeat!',
  },
  {
    id: 'tornado-twins', name: 'Tornado Twins', emoji: '👯', power: 94, color: '#67e8f9',
    catchphrase: 'Two spins are better than one!',
    defeatLine: 'We are all spun out...',
  },
  {
    id: 'lightning-lion', name: 'Lightning Lion', emoji: '🦁', power: 96, color: '#fde047',
    catchphrase: 'Hear my thunder roar!',
    defeatLine: 'My mane lost its spark...',
  },
  // Rainbow Kingdom
  {
    id: 'rainbow-unicorn', name: 'Rainbow Unicorn', emoji: '🦄', power: 98, color: '#f0abfc',
    catchphrase: 'Taste the rainbow of defeat!',
    defeatLine: 'My sparkle... faded!',
  },
  {
    id: 'star-fairy', name: 'Star Fairy', emoji: '🧚', power: 100, color: '#fda4af',
    catchphrase: 'A little stardust goes a long way!',
    defeatLine: 'My wand is out of wishes!',
  },
  {
    id: 'sunbeam-knight', name: 'Sunbeam Knight', emoji: '🌞', power: 102, color: '#fbbf24',
    catchphrase: 'I shine brighter than a thousand suns!',
    defeatLine: 'My light... dimmed!',
  },
  {
    id: 'aurora-angel', name: 'Aurora Angel', emoji: '👼', power: 104, color: '#a5f3fc',
    catchphrase: 'The northern lights fight for me!',
    defeatLine: 'Falling from the sky...',
  },
  {
    id: 'prism-dragon', name: 'Prism Dragon', emoji: '🌈', power: 106, color: '#e879f9',
    catchphrase: 'Every color of defeat awaits you!',
    defeatLine: 'My colors have scattered!',
  },
  // Outer Space
  {
    id: 'astro-ape', name: 'Astro Ape', emoji: '🦍', power: 108, color: '#a8a29e',
    catchphrase: 'Space bananas power my spin!',
    defeatLine: 'Ooh ooh... back to the moon...',
  },
  {
    id: 'meteor-monster', name: 'Meteor Monster', emoji: '👾', power: 110, color: '#c084fc',
    catchphrase: 'I crash harder than a meteor!',
    defeatLine: 'Crashed and burned!',
  },
  {
    id: 'saturn-samurai', name: 'Saturn Samurai', emoji: '🪐', power: 112, color: '#fcd34d',
    catchphrase: 'My rings cut deeper than any sword!',
    defeatLine: 'My rings... shattered!',
  },
  {
    id: 'rocket-rabbit', name: 'Rocket Rabbit', emoji: '🐇', power: 114, color: '#f9fafb',
    catchphrase: 'Catch me if you can, earthling!',
    defeatLine: 'Out of rocket fuel...',
  },
  {
    id: 'black-hole-baron', name: 'Black Hole Baron', emoji: '🕳️', power: 116, color: '#6b21a8',
    catchphrase: 'Nothing escapes my pull!',
    defeatLine: 'Collapsing in on myself!',
  },
  // Cyber Planet
  {
    id: 'laser-lizard', name: 'Laser Lizard', emoji: '🦎', power: 118, color: '#4ade80',
    catchphrase: 'Pew pew! Lasers never miss!',
    defeatLine: 'My batteries are drained...',
  },
  {
    id: 'pixel-phantom', name: 'Pixel Phantom', emoji: '🕹️', power: 120, color: '#818cf8',
    catchphrase: 'GAME OVER for you!',
    defeatLine: 'P-p-pixelated... defeated...',
  },
  {
    id: 'mega-mantis', name: 'Mega Mantis', emoji: '🦗', power: 122, color: '#84cc16',
    catchphrase: 'My blades slice through steel!',
    defeatLine: 'Snipped by a better spin!',
  },
  {
    id: 'chrome-crusher', name: 'Chrome Crusher', emoji: '🦾', power: 124, color: '#9ca3af',
    catchphrase: 'I crush beys for breakfast!',
    defeatLine: 'My gears... grinding to a halt!',
  },
  {
    id: 'virus-king', name: 'Virus King', emoji: '🦠', power: 126, color: '#65a30d',
    catchphrase: 'I will corrupt your spin!',
    defeatLine: 'System purged... you win!',
  },
  // Chaos Realm
  {
    id: 'comet-queen', name: 'Comet Queen', emoji: '☄️', power: 128, color: '#fb923c',
    catchphrase: 'Bow before my cosmic tail!',
    defeatLine: 'My comet has burned out...',
  },
  {
    id: 'galaxy-ghost', name: 'Galaxy Ghost', emoji: '💫', power: 130, color: '#ddd6fe',
    catchphrase: 'BOO! Scared your bey yet?',
    defeatLine: 'Fading into stardust...',
  },
  {
    id: 'cosmo-kraken', name: 'Cosmo Kraken', emoji: '🐙', power: 132, color: '#f472b6',
    catchphrase: 'Eight arms, one champion!',
    defeatLine: 'Glub... back to the deep...',
  },
  {
    id: 'oni-emperor', name: 'Oni Emperor', emoji: '👹', power: 134, color: '#dc2626',
    catchphrase: 'No mortal defeats the Oni Emperor!',
    defeatLine: 'The emperor... dethroned!',
  },
  {
    id: 'chaos-dragon-god', name: 'Chaos Dragon God', emoji: '🐲', power: 136, color: '#a21caf',
    catchphrase: 'I devoured the stars — your bey is next!',
    defeatLine: 'Impossible... the universe bows to YOU!',
    requiresEarned: 5000,
  },
];

// Questions start with small numbers and grow very gently toward the parent-set
// max: up to 5 on the first opponent, +2 per opponent, capped at the parent's range.
export const questionRange = (tier: number, base: [number, number]): [number, number] => [
  base[0],
  Math.min(base[1], Math.max(base[0], 5 + tier * 2)),
];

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
