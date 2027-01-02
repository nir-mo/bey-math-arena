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
  // Lost Realms gear
  { id: 'blade-crystal', name: 'Crystal Fang', slot: 'blade', power: 26, price: 1800, color: '#a78bfa', motif: '💎', teeth: 26 },
  { id: 'blade-rex', name: 'Rex Crusher', slot: 'blade', power: 30, price: 2400, color: '#16a34a', motif: '🦖', teeth: 28 },
  { id: 'blade-skull', name: 'Skull Slasher', slot: 'blade', power: 34, price: 3200, color: '#e2e8f0', motif: '💀', teeth: 30 },
  { id: 'blade-legend', name: 'Legend Excalibur', slot: 'blade', power: 38, price: 4500, color: '#fde047', motif: '⚔️', teeth: 32 },
  // Upside-Down Worlds gear
  { id: 'blade-tsunami', name: 'Tsunami Jaw', slot: 'blade', power: 42, price: 5500, color: '#0ea5e9', motif: '🌊', teeth: 34 },
  { id: 'blade-frostbite', name: 'Frostbite Saber', slot: 'blade', power: 47, price: 7000, color: '#a5f3fc', motif: '🧊', teeth: 36 },
  { id: 'blade-nightmare', name: 'Nightmare Edge', slot: 'blade', power: 52, price: 9000, color: '#312e81', motif: '🌚', teeth: 38 },
  { id: 'blade-eternity', name: 'Eternity Blade', slot: 'blade', power: 58, price: 12000, color: '#fde68a', motif: '♾️', teeth: 40 },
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
  // Lost Realms gear
  { id: 'disc-geode', name: 'Geode Disc', slot: 'disc', power: 23, price: 1800, color: '#7c3aed', motif: '🪨' },
  { id: 'disc-fossil', name: 'Fossil Disc', slot: 'disc', power: 26, price: 2400, color: '#d6b98c', motif: '🦴' },
  { id: 'disc-ghost', name: 'Ghost Disc', slot: 'disc', power: 30, price: 3200, color: '#64748b', motif: '👻' },
  { id: 'disc-aegis', name: 'Legend Aegis', slot: 'disc', power: 34, price: 4500, color: '#fbbf24', motif: '🏆' },
  // Upside-Down Worlds gear
  { id: 'disc-coral', name: 'Coral Disc', slot: 'disc', power: 38, price: 5500, color: '#f472b6', motif: '🐚' },
  { id: 'disc-jungle', name: 'Jungle Disc', slot: 'disc', power: 42, price: 7000, color: '#16a34a', motif: '🌴' },
  { id: 'disc-bigtop', name: 'Big Top Disc', slot: 'disc', power: 47, price: 9000, color: '#dc2626', motif: '🎪' },
  { id: 'disc-mirror', name: 'Mirror Disc', slot: 'disc', power: 52, price: 12000, color: '#e2e8f0', motif: '🪞' },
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
  // Lost Realms gear
  { id: 'tip-crystal', name: 'Crystal Tip', slot: 'tip', power: 23, price: 1800, color: '#a5f3fc', motif: '🔮' },
  { id: 'tip-raptor', name: 'Raptor Tip', slot: 'tip', power: 26, price: 2400, color: '#22c55e', motif: '🦕' },
  { id: 'tip-phantom', name: 'Phantom Tip', slot: 'tip', power: 30, price: 3200, color: '#818cf8', motif: '🕸️' },
  { id: 'tip-omega', name: 'Omega Tip', slot: 'tip', power: 34, price: 4500, color: '#f8fafc', motif: '🌀' },
  // Upside-Down Worlds gear
  { id: 'tip-iceberg', name: 'Iceberg Tip', slot: 'tip', power: 38, price: 5500, color: '#a5f3fc', motif: '❄️' },
  { id: 'tip-piston', name: 'Piston Tip', slot: 'tip', power: 42, price: 7000, color: '#6b7280', motif: '🔩' },
  { id: 'tip-dream', name: 'Dream Tip', slot: 'tip', power: 47, price: 9000, color: '#818cf8', motif: '💤' },
  { id: 'tip-royal', name: 'Royal Tip', slot: 'tip', power: 52, price: 12000, color: '#fbbf24', motif: '👑' },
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
  // === Beyond Chaos: the Lost Realms ===
  // Crystal Caverns
  {
    id: 'gem-golem', name: 'Gem Golem', emoji: '💎', power: 138, color: '#a78bfa',
    catchphrase: 'My crystals never crack!',
    defeatLine: 'Shattered... like glass!',
  },
  {
    id: 'cave-bat', name: 'Cave Bat', emoji: '🦇', power: 139, color: '#7c3aed',
    catchphrase: 'Echo echo! You are in MY cave now!',
    defeatLine: 'My echoes... faded out...',
  },
  {
    id: 'mushroom-monk', name: 'Mushroom Monk', emoji: '🍄', power: 141, color: '#4ade80',
    catchphrase: 'One punch of spore power!',
    defeatLine: 'I am feeling mushy...',
  },
  {
    id: 'crystal-seer', name: 'Crystal Seer', emoji: '🔮', power: 142, color: '#f0abfc',
    catchphrase: 'I already saw your defeat in my crystal ball!',
    defeatLine: 'I did not foresee THIS!',
  },
  {
    id: 'geode-giant', name: 'Geode Giant', emoji: '🪨', power: 144, color: '#d6d3d1',
    catchphrase: 'I am older than the mountains!',
    defeatLine: 'Crumbled to pebbles...',
  },
  // Dino Dimension
  {
    id: 'bronto-bruiser', name: 'Bronto Bruiser', emoji: '🦕', power: 145, color: '#22c55e',
    catchphrase: 'Stomp stomp! Feel the ground shake!',
    defeatLine: 'That... bruised ME!',
  },
  {
    id: 'croco-crusher', name: 'Croco Crusher', emoji: '🐊', power: 147, color: '#dc2626',
    catchphrase: 'CHOMP! My jaws never let go!',
    defeatLine: 'Snapped... by a spin!',
  },
  {
    id: 'bone-baron', name: 'Bone Baron', emoji: '🦴', power: 148, color: '#d6b98c',
    catchphrase: 'I have a bone to pick with you!',
    defeatLine: 'Rattled to the bone...',
  },
  {
    id: 'ptero-pilot', name: 'Ptero Pilot', emoji: '🦤', power: 150, color: '#94a3b8',
    catchphrase: 'Attack from the sky! WHOOSH!',
    defeatLine: 'Mayday! Going dooown!',
  },
  {
    id: 'volcano-rex', name: 'Volcano Rex', emoji: '🌋', power: 151, color: '#f97316',
    catchphrase: 'My flames melt steel beys!',
    defeatLine: 'My fire... fizzled out!',
  },
  // Spooky Hollow
  {
    id: 'ghost-captain', name: 'Ghost Captain', emoji: '👻', power: 153, color: '#64748b',
    catchphrase: 'All aboard my ghost ship... FOREVER!',
    defeatLine: 'Abandon ship... I am sunk!',
  },
  {
    id: 'pumpkin-prince', name: 'Pumpkin Prince', emoji: '🎃', power: 154, color: '#f59e0b',
    catchphrase: 'Trick AND trick! No treats for you!',
    defeatLine: 'I have been carved up!',
  },
  {
    id: 'vampire-viper', name: 'Vampire Viper', emoji: '🧛', power: 156, color: '#1e293b',
    catchphrase: 'I vant to drain your spin!',
    defeatLine: 'Back to my coffin...',
  },
  {
    id: 'zombie-zebra', name: 'Zombie Zebra', emoji: '🧟', power: 157, color: '#a3e635',
    catchphrase: 'Braaains... I mean... SPIIINS!',
    defeatLine: 'Back to my nap... forever...',
  },
  {
    id: 'skeleton-samurai', name: 'Skeleton Samurai', emoji: '💀', power: 159, color: '#e2e8f0',
    catchphrase: 'My blade never rests!',
    defeatLine: 'I fall to pieces!',
  },
  // Realm of Legends
  {
    id: 'mer-king', name: 'Mer King', emoji: '🧜', power: 160, color: '#0ea5e9',
    catchphrase: 'The ocean itself fights for me!',
    defeatLine: 'Glub... the tide has turned!',
  },
  {
    id: 'flame-phoenix', name: 'Flame Phoenix', emoji: '🔥', power: 162, color: '#fb923c',
    catchphrase: 'I burn brighter with every battle!',
    defeatLine: 'My ashes... scattered...',
  },
  {
    id: 'trident-titan', name: 'Trident Titan', emoji: '🔱', power: 163, color: '#2563eb',
    catchphrase: 'My trident commands the storm!',
    defeatLine: 'My trident... dropped!',
  },
  {
    id: 'infinity-knight', name: 'Infinity Knight', emoji: '⚔️', power: 165, color: '#38bdf8',
    catchphrase: 'My sword cuts through time itself!',
    defeatLine: 'Knighted... by a better blader!',
  },
  {
    id: 'omega-overlord', name: 'Omega Overlord', emoji: '🌀', power: 166, color: '#fde047',
    catchphrase: 'I created this arena — and I will end it!',
    defeatLine: 'The arena... belongs to you now, champion!',
    requiresEarned: 10000,
  },
  // === Beyond Omega: the Upside-Down Worlds ===
  // Coral Abyss
  {
    id: 'dolphin-dasher', name: 'Dolphin Dasher', emoji: '🐬', power: 168, color: '#38bdf8',
    catchphrase: 'Splash! Too slow to catch my waves!',
    defeatLine: 'Flipped... by a landlubber!',
  },
  {
    id: 'puffer-puncher', name: 'Puffer Puncher', emoji: '🐡', power: 170, color: '#fbbf24',
    catchphrase: 'I blow up when I battle!',
    defeatLine: 'Deflated... whoosh...',
  },
  {
    id: 'squid-squire', name: 'Squid Squire', emoji: '🦑', power: 172, color: '#c084fc',
    catchphrase: 'Ten arms of inky doom!',
    defeatLine: 'I have inked my last...',
  },
  {
    id: 'whale-warlord', name: 'Whale Warlord', emoji: '🐳', power: 174, color: '#0ea5e9',
    catchphrase: 'I make waves BIG enough to sink you!',
    defeatLine: 'A whale of a defeat...',
  },
  {
    id: 'lobster-legend', name: 'Lobster Legend', emoji: '🦞', power: 176, color: '#ef4444',
    catchphrase: 'My claws crush steel!',
    defeatLine: 'I am boiled... beaten!',
  },
  // Jungle of Giants
  {
    id: 'monkey-mischief', name: 'Monkey Mischief', emoji: '🐒', power: 178, color: '#a16207',
    catchphrase: 'Ook ook! Bet you cannot spin in a tree!',
    defeatLine: 'No more monkeying around...',
  },
  {
    id: 'giraffe-general', name: 'Giraffe General', emoji: '🦒', power: 180, color: '#facc15',
    catchphrase: 'I see your every move from up here!',
    defeatLine: 'That defeat was... neck and neck!',
  },
  {
    id: 'rhino-rampage', name: 'Rhino Rampage', emoji: '🦏', power: 182, color: '#94a3b8',
    catchphrase: 'CHARGE! Nothing stops my horn!',
    defeatLine: 'Stopped... in my tracks!',
  },
  {
    id: 'panther-prowler', name: 'Panther Prowler', emoji: '🐆', power: 184, color: '#f59e0b',
    catchphrase: 'You never hear me coming!',
    defeatLine: 'My prowl... grounded!',
  },
  {
    id: 'elephant-emperor', name: 'Elephant Emperor', emoji: '🐘', power: 186, color: '#64748b',
    catchphrase: 'I never forget a victory!',
    defeatLine: 'I will never forget THIS defeat...',
  },
  // Frozen Fortress
  {
    id: 'penguin-punisher', name: 'Penguin Punisher', emoji: '🐧', power: 188, color: '#38bdf8',
    catchphrase: 'Waddle you do against my ice slide?',
    defeatLine: 'Slipped on my own ice...',
  },
  {
    id: 'snowman-sniper', name: 'Snowman Sniper', emoji: '⛄', power: 190, color: '#e0f2fe',
    catchphrase: 'My snowballs never miss!',
    defeatLine: 'I am slush now...',
  },
  {
    id: 'elk-enforcer', name: 'Elk Enforcer', emoji: '🦌', power: 192, color: '#b45309',
    catchphrase: 'My antlers block every attack!',
    defeatLine: 'De-horned... defeated!',
  },
  {
    id: 'ice-golem', name: 'Ice Golem', emoji: '🧊', power: 194, color: '#a5f3fc',
    catchphrase: 'Absolute zero chance you win!',
    defeatLine: 'Cracked... and melting!',
  },
  {
    id: 'polar-paladin', name: 'Polar Paladin', emoji: '🐻‍❄️', power: 196, color: '#f8fafc',
    catchphrase: 'The frozen north fights with me!',
    defeatLine: 'Hibernation time...',
  },
  // Circus of Chaos
  {
    id: 'juggler-jinx', name: 'Juggler Jinx', emoji: '🤹', power: 198, color: '#f472b6',
    catchphrase: 'Can you keep up with THREE beys?',
    defeatLine: 'Dropped the ball...',
  },
  {
    id: 'clown-crusher', name: 'Clown Crusher', emoji: '🤡', power: 200, color: '#ef4444',
    catchphrase: 'Honk honk! The joke is on you!',
    defeatLine: 'My smile... upside down!',
  },
  {
    id: 'magician-max', name: 'Magician Max', emoji: '🎩', power: 202, color: '#6366f1',
    catchphrase: 'Now you see your bey... now you do not!',
    defeatLine: 'My trick... backfired!',
  },
  {
    id: 'puppet-master', name: 'Puppet Master', emoji: '🎭', power: 204, color: '#a855f7',
    catchphrase: 'Dance, little blader, dance!',
    defeatLine: 'My strings are cut!',
  },
  {
    id: 'ringmaster', name: 'The Ringmaster', emoji: '🎪', power: 206, color: '#dc2626',
    catchphrase: 'Welcome to the greatest defeat on earth!',
    defeatLine: 'The show... is over...',
  },
  // Gear Works
  {
    id: 'wrench-wrecker', name: 'Wrench Wrecker', emoji: '🔧', power: 208, color: '#9ca3af',
    catchphrase: 'Time to tighten up this battle!',
    defeatLine: 'I have come loose...',
  },
  {
    id: 'magnet-menace', name: 'Magnet Menace', emoji: '🧲', power: 210, color: '#e11d48',
    catchphrase: 'You cannot resist my pull!',
    defeatLine: 'My poles... reversed!',
  },
  {
    id: 'spring-spinner', name: 'Spring Spinner', emoji: '🪀', power: 212, color: '#22d3ee',
    catchphrase: 'I bounce back from everything!',
    defeatLine: 'Sprung... my last spring!',
  },
  {
    id: 'bolt-bruiser', name: 'Bolt Bruiser', emoji: '🔩', power: 214, color: '#6b7280',
    catchphrase: 'I am built tougher than titanium!',
    defeatLine: 'My bolts... rattled loose!',
  },
  {
    id: 'gear-golem', name: 'Gear Golem', emoji: '⚙️', power: 216, color: '#475569',
    catchphrase: 'My gears grind beys to dust!',
    defeatLine: 'Jammed... shutting down...',
  },
  // Dream Dungeon
  {
    id: 'sleep-walker', name: 'Sleep Walker', emoji: '😴', power: 218, color: '#818cf8',
    catchphrase: 'I win battles in my sleep!',
    defeatLine: 'What a nightmare...',
  },
  {
    id: 'nightmare-knight', name: 'Nightmare Knight', emoji: '🌚', power: 220, color: '#312e81',
    catchphrase: 'Your sweetest dreams end here!',
    defeatLine: 'Waking up... nooo!',
  },
  {
    id: 'snooze-sorcerer', name: 'Snooze Sorcerer', emoji: '🌛', power: 222, color: '#c4b5fd',
    catchphrase: 'Yawn... I will beat you before bedtime!',
    defeatLine: 'Time for my forever nap...',
  },
  {
    id: 'dream-eater', name: 'Dream Eater', emoji: '💤', power: 224, color: '#7c3aed',
    catchphrase: 'I feast on beaten bladers’ dreams!',
    defeatLine: 'I have lost my appetite...',
  },
  {
    id: 'star-bandit', name: 'Star Bandit', emoji: '🌠', power: 226, color: '#fde047',
    catchphrase: 'I stole the stars — your bey is next!',
    defeatLine: 'Caught... red-handed!',
  },
  // Mirror Maze
  {
    id: 'mirror-mimic', name: 'Mirror Mimic', emoji: '🪞', power: 228, color: '#cbd5e1',
    catchphrase: 'I copy your every spin!',
    defeatLine: 'My reflection... shattered!',
  },
  {
    id: 'puzzle-phantom', name: 'Puzzle Phantom', emoji: '🧩', power: 230, color: '#34d399',
    catchphrase: 'You will never solve my maze!',
    defeatLine: 'I am puzzled... how?!',
  },
  {
    id: 'dice-duke', name: 'Dice Duke', emoji: '🎲', power: 232, color: '#f8fafc',
    catchphrase: 'Luck is ALWAYS on my side!',
    defeatLine: 'Snake eyes... I lose!',
  },
  {
    id: 'joker-jack', name: 'Joker Jack', emoji: '🃏', power: 234, color: '#f43f5e',
    catchphrase: 'I always have a card up my sleeve!',
    defeatLine: 'You have called my bluff!',
  },
  {
    id: 'chess-champion', name: 'Chess Champion', emoji: '♟️', power: 236, color: '#cbd5e1',
    catchphrase: 'Checkmate in three spins!',
    defeatLine: 'You... checkmated ME!',
  },
  // Eternity Throne
  {
    id: 'time-titan', name: 'Time Titan', emoji: '⏳', power: 238, color: '#f59e0b',
    catchphrase: 'Your time is UP, little blader!',
    defeatLine: 'Out of time... at last...',
  },
  {
    id: 'swan-sovereign', name: 'Swan Sovereign', emoji: '🦢', power: 240, color: '#f1f5f9',
    catchphrase: 'Grace and power — I have it all!',
    defeatLine: 'My swan song...',
  },
  {
    id: 'elf-eternal', name: 'Elf Eternal', emoji: '🧝', power: 242, color: '#4ade80',
    catchphrase: 'I have trained for ten thousand years!',
    defeatLine: 'Ten thousand years... undone!',
  },
  {
    id: 'crown-prince', name: 'Crown Prince', emoji: '🤴', power: 244, color: '#fbbf24',
    catchphrase: 'The throne is MINE by right!',
    defeatLine: 'I bow... to the true heir!',
  },
  {
    id: 'eternity-emperor', name: 'Eternity Emperor', emoji: '♾️', power: 246, color: '#fde68a',
    catchphrase: 'I have never lost — not once in forever!',
    defeatLine: 'Forever... has finally ended. Hail the champion!',
    requiresEarned: 20000,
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
