// Beyblade battle resolution: parts power + math charge + luck vs opponent power + luck.

export const LUCK_MAX = 6; // each side rolls 0..LUCK_MAX

// Each correct answer charges more against harder opponents, so good math can
// topple a stronger beyblade even before the parts catch up.
export const chargePerCorrect = (tier: number): number => 3 + Math.floor(tier / 2);

// Map stars are earned by math alone — the share of charge questions answered
// correctly, win or lose. 3 stars = perfect math at that location.
export const starsFor = (correct: number, total: number): number =>
  total > 0 ? Math.round((3 * correct) / total) : 0;

export interface BattleResult {
  playerScore: number;
  opponentScore: number;
  playerLuck: number;
  opponentLuck: number;
  playerWins: boolean;
}

// ponytail: one flat power number + luck roll; add per-slot type matchups if battles feel samey
export const resolveBattle = (
  partsPower: number,
  chargeBonus: number,
  opponentPower: number,
  rng: () => number = Math.random,
): BattleResult => {
  const playerLuck = Math.floor(rng() * (LUCK_MAX + 1));
  const opponentLuck = Math.floor(rng() * (LUCK_MAX + 1));
  const playerScore = partsPower + chargeBonus + playerLuck;
  const opponentScore = opponentPower + opponentLuck;
  return {
    playerScore,
    opponentScore,
    playerLuck,
    opponentLuck,
    playerWins: playerScore >= opponentScore, // ties go to the kid
  };
};
