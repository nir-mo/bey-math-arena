import { useCallback, useEffect, useState } from 'react';
import {
  playSuccessSfx,
  playMistakeSfx,
  playLaunchSfx,
  playClashSfx,
  playVictorySfx,
  playDefeatSfx,
} from '@/lib/audio';

export interface SoundSettings {
  sfxEnabled: boolean;
  sfxVolume: number;
}

const KEY = 'bey-math-arena-sound';

const defaults: SoundSettings = { sfxEnabled: true, sfxVolume: 0.5 };

export const useSounds = () => {
  const [settings, setSettings] = useState<SoundSettings>(() => {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
    } catch {
      return defaults;
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(settings));
  }, [settings]);

  const sfx = useCallback(
    (play: (volume: number) => void) => () => {
      if (settings.sfxEnabled) play(settings.sfxVolume);
    },
    [settings.sfxEnabled, settings.sfxVolume],
  );

  const updateSoundSettings = useCallback((partial: Partial<SoundSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  }, []);

  return {
    playSuccess: sfx(playSuccessSfx),
    playMistake: sfx(playMistakeSfx),
    playLaunch: sfx(playLaunchSfx),
    playClash: sfx(playClashSfx),
    playVictory: sfx(playVictorySfx),
    playDefeat: sfx(playDefeatSfx),
    soundSettings: settings,
    updateSoundSettings,
  };
};
