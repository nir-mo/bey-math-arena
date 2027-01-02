import { describe, it, expect } from 'vitest';
import { resolveBattle, chargePerCorrect, starsFor, LUCK_MAX } from './battle';
import { beyParts, beyOpponents, equationTerms, partsPower, isBeyOpponentUnlocked, questionRange, winPoints, STARTER_PARTS, SLOT_INFO, BeySlot } from './data';

describe('resolveBattle', () => {
  it('ties go to the player', () => {
    const r = resolveBattle(10, 0, 10, () => 0);
    expect(r.playerLuck).toBe(0);
    expect(r.opponentLuck).toBe(0);
    expect(r.playerWins).toBe(true);
  });

  it('adds parts, charge and luck into the player score', () => {
    const r = resolveBattle(7, 9, 20, () => 0.999);
    expect(r.playerLuck).toBe(LUCK_MAX);
    expect(r.playerScore).toBe(7 + 9 + LUCK_MAX);
    expect(r.opponentScore).toBe(20 + LUCK_MAX);
    expect(r.playerWins).toBe(r.playerScore >= r.opponentScore);
  });
});

describe('beyblade catalog', () => {
  it('has unique part ids and a free starter for every slot', () => {
    const ids = beyParts.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const slot of Object.keys(SLOT_INFO) as BeySlot[]) {
      const starter = beyParts.find(p => p.slot === slot && p.price === 0);
      expect(starter?.id).toBe(STARTER_PARTS[slot]);
    }
  });

  it('within a slot, paying more always buys more power', () => {
    for (const slot of Object.keys(SLOT_INFO) as BeySlot[]) {
      const parts = beyParts.filter(p => p.slot === slot);
      for (let i = 1; i < parts.length; i++) {
        expect(parts[i].price).toBeGreaterThan(parts[i - 1].price);
        expect(parts[i].power).toBeGreaterThan(parts[i - 1].power);
      }
    }
  });

  it('opponents get progressively stronger', () => {
    for (let i = 1; i < beyOpponents.length; i++) {
      expect(beyOpponents[i].power).toBeGreaterThan(beyOpponents[i - 1].power);
    }
  });

  it('starter parts have positive power', () => {
    expect(partsPower(Object.values(STARTER_PARTS))).toBeGreaterThan(0);
  });
});

describe('difficulty scaling', () => {
  it('questions start small and grow very gently toward the parent max', () => {
    expect(questionRange(0, [0, 50])).toEqual([0, 5]);
    expect(questionRange(5, [0, 50])).toEqual([0, 15]);
    expect(questionRange(30, [0, 50])).toEqual([0, 50]); // capped at parent max
  });

  it('never exceeds the parent range', () => {
    expect(questionRange(10, [0, 20])).toEqual([0, 20]);
    expect(questionRange(0, [20, 50])).toEqual([20, 20]); // min respected
  });

  it('Upside-Down Worlds randomly mix one-step and two-step equations', () => {
    // Below tier 66: always two terms, no matter the roll
    expect(equationTerms(0, () => 0)).toBe(2);
    expect(equationTerms(65, () => 0)).toBe(2);
    // Tier 66+: the roll decides
    expect(equationTerms(66, () => 0.2)).toBe(3);
    expect(equationTerms(66, () => 0.8)).toBe(2);
  });

  it('two-step questions use smaller per-term numbers', () => {
    expect(questionRange(66, [0, 50], 3)).toEqual([0, 15]);
    expect(questionRange(66, [0, 50], 2)).toEqual([0, 50]); // one-step keeps normal size
    expect(questionRange(66, [20, 50], 3)).toEqual([20, 20]); // parent min respected
  });

  it('later opponents charge more per correct answer', () => {
    expect(chargePerCorrect(0)).toBe(3);
    expect(chargePerCorrect(4)).toBe(5);
    expect(chargePerCorrect(beyOpponents.length - 1)).toBe(55);
  });

  it('stronger opponents pay more, and the weakest rematch pays least of all', () => {
    expect(winPoints(0, true)).toBe(30);
    expect(winPoints(20, true)).toBe(130);
    expect(winPoints(0, false)).toBe(10);
    expect(winPoints(20, false)).toBe(50);
    for (let tier = 0; tier < beyOpponents.length; tier++) {
      // a first victory always beats rematching anything weaker
      expect(winPoints(tier, true)).toBeGreaterThan(winPoints(tier, false));
      // rematch pay grows with strength: farming the weakest enemy pays least
      if (tier > 0) expect(winPoints(tier, false)).toBeGreaterThan(winPoints(tier - 1, false));
    }
  });

  it('every opponent is beatable with top parts and a full charge', () => {
    const bestParts = (['blade', 'disc', 'tip'] as BeySlot[]).map(slot =>
      beyParts.filter(p => p.slot === slot).sort((a, b) => b.power - a.power)[0].id,
    );
    // Average luck for both sides: the kid should always be favored
    for (let tier = 0; tier < beyOpponents.length; tier++) {
      const fullCharge = 3 * chargePerCorrect(tier); // 3 questions, all correct
      const r = resolveBattle(partsPower(bestParts), fullCharge, beyOpponents[tier].power, () => 0.5);
      expect(r.playerWins, beyOpponents[tier].id).toBe(true);
    }
  });
});

describe('starsFor', () => {
  it('maps correct answers to 0-3 map stars', () => {
    expect(starsFor(3, 3)).toBe(3);
    expect(starsFor(2, 3)).toBe(2);
    expect(starsFor(1, 3)).toBe(1);
    expect(starsFor(0, 3)).toBe(0);
    expect(starsFor(3, 4)).toBe(2);
    expect(starsFor(4, 4)).toBe(3);
    expect(starsFor(0, 0)).toBe(0);
  });
});

describe('opponent unlocking', () => {
  const allButZeus = beyOpponents.filter(o => !o.requiresEarned).map(o => o.id);
  const zeusIndex = beyOpponents.findIndex(o => o.id === 'zeus');

  it('first opponent is open, later ones need the previous one beaten', () => {
    expect(isBeyOpponentUnlocked(0, [], 300)).toBe(true);
    expect(isBeyOpponentUnlocked(1, [], 300)).toBe(false);
    expect(isBeyOpponentUnlocked(1, [beyOpponents[0].id], 300)).toBe(true);
  });

  it('Zeus needs 2000 lifetime BP on top of the path', () => {
    expect(isBeyOpponentUnlocked(zeusIndex, allButZeus, 1999)).toBe(false);
    expect(isBeyOpponentUnlocked(zeusIndex, allButZeus, 2000)).toBe(true);
    // points alone are not enough — the path still matters
    expect(isBeyOpponentUnlocked(zeusIndex, [], 2000)).toBe(false);
  });

  it('Chaos Dragon God needs 5000 lifetime BP on top of the path', () => {
    const idx = beyOpponents.findIndex(o => o.id === 'chaos-dragon-god');
    const pathDone = [beyOpponents[idx - 1].id];
    expect(isBeyOpponentUnlocked(idx, pathDone, 4999)).toBe(false);
    expect(isBeyOpponentUnlocked(idx, pathDone, 5000)).toBe(true);
  });

  it('Omega Overlord needs 10000 lifetime BP on top of the path', () => {
    const idx = beyOpponents.findIndex(o => o.id === 'omega-overlord');
    const pathDone = [beyOpponents[idx - 1].id];
    expect(isBeyOpponentUnlocked(idx, pathDone, 9999)).toBe(false);
    expect(isBeyOpponentUnlocked(idx, pathDone, 10000)).toBe(true);
  });

  it('Eternity Emperor is the final boss and needs 20000 lifetime BP', () => {
    const lastIndex = beyOpponents.length - 1;
    expect(beyOpponents[lastIndex].id).toBe('eternity-emperor');
    const pathDone = [beyOpponents[lastIndex - 1].id];
    expect(isBeyOpponentUnlocked(lastIndex, pathDone, 19999)).toBe(false);
    expect(isBeyOpponentUnlocked(lastIndex, pathDone, 20000)).toBe(true);
  });
});
