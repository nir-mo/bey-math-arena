import { describe, it, expect } from 'vitest';
import { resolveBattle, chargePerCorrect, LUCK_MAX } from './battle';
import { beyParts, beyOpponents, partsPower, isBeyOpponentUnlocked, questionConfig, STARTER_PARTS, SLOT_INFO, BeySlot } from './data';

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
  it('questions keep the base difficulty on the first opponent', () => {
    const qc = questionConfig(0, [1, 10]);
    expect(qc.range).toEqual([1, 10]);
    expect(qc.equationLength).toBe(2);
  });

  it('questions get bigger and longer on later opponents', () => {
    const qc = questionConfig(12, [1, 10]);
    expect(qc.range).toEqual([1, 34]);
    expect(qc.equationLength).toBe(4);
  });

  it('harder questions charge more per correct answer', () => {
    expect(chargePerCorrect(0)).toBe(3);
    expect(chargePerCorrect(4)).toBe(4);
    expect(chargePerCorrect(12)).toBe(6);
  });

  it('Zeus is beatable with top parts and a full charge', () => {
    const bestParts = (['blade', 'disc', 'tip'] as BeySlot[]).map(slot =>
      beyParts.filter(p => p.slot === slot).sort((a, b) => b.power - a.power)[0].id,
    );
    const zeus = beyOpponents[beyOpponents.length - 1];
    const tier = beyOpponents.length - 1;
    const fullCharge = 3 * chargePerCorrect(tier); // 3 questions, all correct
    // Average luck for both sides: the kid should be favored
    const r = resolveBattle(partsPower(bestParts), fullCharge, zeus.power, () => 0.5);
    expect(r.playerWins).toBe(true);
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
});
