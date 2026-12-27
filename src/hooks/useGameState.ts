import { useCallback, useEffect, useState } from 'react';
import { STARTER_PARTS, BEY_START_POINTS } from '@/beyblade/data';

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'powerOfTwo';

export interface GameSettings {
  beyOperations: Operation[];
  beyNumberRange: [number, number];
  beyQuestionsPerBattle: number;
}

export interface BeyEquipped {
  blade: string;
  disc: string;
  tip: string;
}

interface GameState {
  beyPoints: number;
  beyPointsEarned: number; // lifetime earnings, gates special bosses like Zeus
  ownedBeyParts: string[];
  equippedBeyParts: BeyEquipped;
  defeatedBeyOpponents: string[];
  beyStars: Record<string, number>; // best math stars (0-3) per opponent
  settings: GameSettings;
}

const KEY = 'bey-math-arena-state';

const defaultState: GameState = {
  beyPoints: BEY_START_POINTS,
  beyPointsEarned: BEY_START_POINTS,
  ownedBeyParts: Object.values(STARTER_PARTS),
  equippedBeyParts: { ...STARTER_PARTS },
  defeatedBeyOpponents: [],
  beyStars: {},
  settings: {
    beyOperations: ['addition', 'subtraction'],
    beyNumberRange: [0, 50],
    beyQuestionsPerBattle: 3,
  },
};

const load = (): GameState => {
  try {
    const saved = localStorage.getItem(KEY);
    if (!saved) return defaultState;
    const parsed = JSON.parse(saved);
    return {
      ...defaultState,
      ...parsed,
      equippedBeyParts: { ...defaultState.equippedBeyParts, ...(parsed.equippedBeyParts ?? {}) },
      beyStars: parsed.beyStars ?? {},
      settings: { ...defaultState.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return defaultState;
  }
};

export const useGameState = () => {
  const [state, setState] = useState<GameState>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const addBeyPoints = useCallback((amount: number) => {
    setState(prev => ({
      ...prev,
      beyPoints: Math.max(0, prev.beyPoints + amount),
      beyPointsEarned: amount > 0 ? prev.beyPointsEarned + amount : prev.beyPointsEarned,
    }));
  }, []);

  const buyBeyPart = useCallback(
    (slot: keyof BeyEquipped, partId: string, price: number): boolean => {
      if (state.beyPoints < price || state.ownedBeyParts.includes(partId)) {
        return false;
      }
      setState(prev => ({
        ...prev,
        beyPoints: prev.beyPoints - price,
        ownedBeyParts: [...prev.ownedBeyParts, partId],
        // Buying auto-equips the new part
        equippedBeyParts: { ...prev.equippedBeyParts, [slot]: partId },
      }));
      return true;
    },
    [state.beyPoints, state.ownedBeyParts],
  );

  const equipBeyPart = useCallback((slot: keyof BeyEquipped, partId: string) => {
    setState(prev =>
      prev.ownedBeyParts.includes(partId)
        ? { ...prev, equippedBeyParts: { ...prev.equippedBeyParts, [slot]: partId } }
        : prev,
    );
  }, []);

  const recordBeyStars = useCallback((opponentId: string, stars: number) => {
    setState(prev =>
      stars > (prev.beyStars[opponentId] ?? 0)
        ? { ...prev, beyStars: { ...prev.beyStars, [opponentId]: Math.min(3, stars) } }
        : prev,
    );
  }, []);

  const defeatBeyOpponent = useCallback((opponentId: string) => {
    setState(prev =>
      prev.defeatedBeyOpponents.includes(opponentId)
        ? prev
        : { ...prev, defeatedBeyOpponents: [...prev.defeatedBeyOpponents, opponentId] },
    );
  }, []);

  const updateSettings = useCallback((partial: Partial<GameSettings>) => {
    setState(prev => ({ ...prev, settings: { ...prev.settings, ...partial } }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(prev => ({ ...defaultState, settings: prev.settings }));
  }, []);

  return {
    ...state,
    addBeyPoints,
    buyBeyPart,
    equipBeyPart,
    recordBeyStars,
    defeatBeyOpponent,
    updateSettings,
    resetProgress,
  };
};
