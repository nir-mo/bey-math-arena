import { useCallback, useEffect, useState } from 'react';
import { playSuccessSfx, playLaunchSfx, playClashSfx, playVictorySfx } from '@/lib/audio';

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
    playLaunch: sfx(playLaunchSfx),
    playClash: sfx(playClashSfx),
    playVictory: sfx(playVictorySfx),
    soundSettings: settings,
    updateSoundSettings,
  };
};
