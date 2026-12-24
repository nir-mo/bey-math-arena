// Beyblade battle resolution: parts power + math charge + luck vs opponent power + luck.

export const LUCK_MAX = 6; // each side rolls 0..LUCK_MAX

// Harder opponents ask harder questions, so each correct answer charges more
export const chargePerCorrect = (tier: number): number => 3 + Math.floor(tier / 4);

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
