import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { GameSettings, Operation } from '@/hooks/useGameState';
import { SoundSettings } from '@/hooks/useSounds';
import { ArrowLeft, AlertTriangle, Lock, Settings, Volume2, VolumeX } from 'lucide-react';

interface ParentSettingsProps {
  settings: GameSettings;
  soundSettings: SoundSettings;
  onUpdateSettings: (settings: Partial<GameSettings>) => void;
  onUpdateSoundSettings: (settings: Partial<SoundSettings>) => void;
  onResetProgress: () => void;
  onBack: () => void;
}

const makeGate = () => ({
  a: 3 + Math.floor(Math.random() * 7),
  b: 3 + Math.floor(Math.random() * 7),
});

export const ParentSettings = ({
  settings,
  soundSettings,
  onUpdateSettings,
  onUpdateSoundSettings,
  onResetProgress,
  onBack,
}: ParentSettingsProps) => {
  const [unlocked, setUnlocked] = useState(false);
  const [gate, setGate] = useState(makeGate);
  const [gateAnswer, setGateAnswer] = useState('');
  const [gateError, setGateError] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const tryGate = () => {
    if (parseInt(gateAnswer, 10) === gate.a * gate.b) {
      setUnlocked(true);
    } else {
      setGate(makeGate());
      setGateAnswer('');
      setGateError(true);
    }
  };

  const toggleOperation = (op: Operation) => {
    const current = settings.beyOperations;
    if (current.includes(op)) {
      if (current.length > 1) {
        onUpdateSettings({ beyOperations: current.filter(o => o !== op) });
      }
    } else {
      onUpdateSettings({ beyOperations: [...current, op] });
    }
  };

  const updateRange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...settings.beyNumberRange] as [number, number];
    newRange[index] = Math.max(0, value);
    if (newRange[0] <= newRange[1]) {
      onUpdateSettings({ beyNumberRange: newRange });
    }
  };

  // Parents-only gate: a quick multiplication an adult can do instantly
  if (!unlocked) {
    return (
      <div className="min-h-screen p-4 flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-indigo-950 text-white">
        <Lock className="w-10 h-10 mb-4 text-white/60" />
        <h1 className="text-2xl font-black mb-1">Parents Only</h1>
        <p className="text-white/60 mb-6">Solve to enter:</p>
        <div className="text-4xl font-black mb-4">
          {gate.a} × {gate.b} = ?
        </div>
        <input
          type="number"
          autoFocus
          value={gateAnswer}
          onChange={e => {
            setGateAnswer(e.target.value);
            setGateError(false);
          }}
          onKeyDown={e => e.key === 'Enter' && tryGate()}
          className="w-32 h-14 rounded-xl border-2 border-white/30 bg-white/10 px-4 text-2xl font-bold text-center mb-3"
        />
        {gateError && <p className="text-red-400 text-sm mb-2">Not quite — try the new one!</p>}
        <div className="flex gap-3 mt-2">
          <Button className="bg-yellow-500 hover:bg-yellow-400 text-black font-black" onClick={tryGate}>
            Enter
          </Button>
          <Button variant="ghost" className="text-white/60 hover:bg-white/10" onClick={onBack}>
            Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="mr-2" /> Back
        </Button>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-black flex items-center justify-center gap-2">
          <Settings className="w-8 h-8 text-muted-foreground" />
          Parent Settings
        </h1>
        <p className="text-muted-foreground mt-1">Adjust difficulty for your child</p>
      </div>

      <div className="max-w-md mx-auto space-y-8">
        {/* Operations */}
        <section className="bg-card rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-bold mb-4">Math Operations</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Used in the battle charge questions (always two numbers, never a negative result).
            Numbers start small (up to 5) and grow very gently from opponent to opponent, up to the
            max set below. Later opponents also award more launch power per correct answer.
          </p>
          <div className="flex flex-wrap gap-3">
            {(['addition', 'subtraction', 'multiplication', 'division'] as Operation[]).map(op => (
              <Button
                key={op}
                variant={settings.beyOperations.includes(op) ? 'default' : 'outline'}
                onClick={() => toggleOperation(op)}
              >
                {op === 'addition' && '+ Addition'}
                {op === 'subtraction' && '− Subtraction'}
                {op === 'multiplication' && '× Multiplication'}
                {op === 'division' && '÷ Division'}
              </Button>
            ))}
          </div>
        </section>

        {/* Number range */}
        <section className="bg-card rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-bold mb-4">Number Range</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Numbers will be between {settings.beyNumberRange[0]} and {settings.beyNumberRange[1]} (base).
          </p>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Min</label>
              <input
                type="number"
                min={0}
                max={100}
                value={settings.beyNumberRange[0]}
                onChange={e => updateRange(0, parseInt(e.target.value) || 0)}
                className="w-full h-12 rounded-xl border-2 border-input bg-background px-4 text-lg font-bold text-center"
              />
            </div>
            <span className="text-2xl font-bold text-muted-foreground mt-6">to</span>
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Max</label>
              <input
                type="number"
                min={0}
                max={100}
                value={settings.beyNumberRange[1]}
                onChange={e => updateRange(1, parseInt(e.target.value) || 0)}
                className="w-full h-12 rounded-xl border-2 border-input bg-background px-4 text-lg font-bold text-center"
              />
            </div>
          </div>
        </section>

        {/* Questions per battle */}
        <section className="bg-card rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-bold mb-4">Questions per Battle</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Each correct answer adds launch power. More questions = more math practice per battle.
            Rematches against an already-beaten opponent ask one extra question.
          </p>
          <input
            type="number"
            min={1}
            max={10}
            value={settings.beyQuestionsPerBattle}
            onChange={e =>
              onUpdateSettings({
                beyQuestionsPerBattle: Math.max(1, Math.min(10, parseInt(e.target.value) || 1)),
              })
            }
            className="w-full h-12 rounded-xl border-2 border-input bg-background px-4 text-lg font-bold text-center"
          />
        </section>

        {/* Sounds */}
        <section className="bg-card rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            {soundSettings.sfxEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            Sound Effects
          </h2>
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium">Sounds</span>
            <Button
              variant={soundSettings.sfxEnabled ? 'default' : 'outline'}
              size="sm"
              onClick={() => onUpdateSoundSettings({ sfxEnabled: !soundSettings.sfxEnabled })}
            >
              {soundSettings.sfxEnabled ? 'On' : 'Off'}
            </Button>
          </div>
          {soundSettings.sfxEnabled && (
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Volume: {Math.round(soundSettings.sfxVolume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={soundSettings.sfxVolume}
                onChange={e => onUpdateSoundSettings({ sfxVolume: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>
          )}
        </section>

        {/* Reset */}
        <section className="bg-card rounded-2xl p-6 shadow-card border-2 border-destructive/20">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            Reset Progress
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Back to 300 BP and starter parts. Settings are kept. This cannot be undone!
          </p>
          {!showResetConfirm ? (
            <Button
              variant="outline"
              onClick={() => setShowResetConfirm(true)}
              className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              Reset All Progress
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button
                variant="destructive"
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                }}
              >
                Yes, Reset Everything
              </Button>
              <Button variant="outline" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
