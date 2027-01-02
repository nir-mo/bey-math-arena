import { useCallback, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { BeyTop } from './BeyTop';
import { BeyOpponent, beyOpponents, equationTerms, getBeyPart, partsPower, questionRange } from './data';
import { BeyEquipped, GameSettings } from '@/hooks/useGameState';
import {
  generateBattleEquation,
  generateNumberCards,
  BattleEquation,
} from '@/lib/battleEquationGenerator';
import { resolveBattle, BattleResult, chargePerCorrect, starsFor } from './battle';
import { ArrowLeft, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import './bey.css';

interface BeyBattleScreenProps {
  opponent: BeyOpponent;
  equippedBeyParts: BeyEquipped;
  settings: GameSettings;
  winReward: number;
  isRematch: boolean;
  onBattleEnd: (won: boolean, stars: number) => void;
  onBack: () => void;
  onPlaySuccess: () => void;
  onPlayLaunch: () => void;
  onPlayClash: () => void;
}

type Phase = 'intro' | 'charge' | 'launch' | 'result';

const COUNTDOWN = ['3', '2', '1', 'LET IT RIP! 🚀'];

export const BeyBattleScreen = ({
  opponent,
  equippedBeyParts,
  settings,
  winReward,
  isRematch,
  onBattleEnd,
  onBack,
  onPlaySuccess,
  onPlayLaunch,
  onPlayClash,
}: BeyBattleScreenProps) => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [qIndex, setQIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [equation, setEquation] = useState<BattleEquation | null>(null);
  const [options, setOptions] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<BattleResult | null>(null);
  const [countdown, setCountdown] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);
  // Snapshot reward and perfect-charge when the battle launches: winning marks
  // the opponent defeated, which flips isRematch-derived props mid-result-screen.
  const earnedRef = useRef(winReward);
  const perfectRef = useRef(false);
  const starsRef = useRef(0);

  // Rematches against an already-beaten opponent ask one extra question
  const totalQuestions = Math.max(1, settings.beyQuestionsPerBattle) + (isRematch ? 1 : 0);
  const myPower = partsPower([equippedBeyParts.blade, equippedBeyParts.disc, equippedBeyParts.tip]);
  const bladePart = getBeyPart(equippedBeyParts.blade);
  const bladeColor = bladePart?.color ?? '#ef4444';
  const discColor = getBeyPart(equippedBeyParts.disc)?.color ?? '#9ca3af';
  const tipColor = getBeyPart(equippedBeyParts.tip)?.color ?? '#22c55e';

  // Later opponents use bigger numbers and reward more charge per correct answer
  const tier = Math.max(0, beyOpponents.findIndex(o => o.id === opponent.id));
  const perCorrect = chargePerCorrect(tier);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const newQuestion = useCallback(() => {
    // One blank always; late tiers randomly add a third term (with smaller
    // numbers). Never negative results.
    const terms = equationTerms(tier);
    const range = questionRange(tier, settings.beyNumberRange, terms);
    const eq = generateBattleEquation({
      operations: settings.beyOperations,
      equationLength: terms,
      numberRange: range,
      maxBlanks: 1,
    });
    setEquation(eq);
    setOptions(generateNumberCards([eq.blanks[0].correctValue], range, 4));
    setPicked(null);
  }, [settings.beyOperations, tier, settings.beyNumberRange[0], settings.beyNumberRange[1]]);

  const startCharge = () => {
    setQIndex(0);
    setCorrectCount(0);
    newQuestion();
    setPhase('charge');
  };

  const launch = (finalCorrect: number) => {
    earnedRef.current = winReward;
    perfectRef.current = finalCorrect === totalQuestions;
    starsRef.current = starsFor(finalCorrect, totalQuestions);
    const battleResult = resolveBattle(myPower, finalCorrect * perCorrect, opponent.power);
    setResult(battleResult);
    setPhase('launch');
    COUNTDOWN.forEach((step, i) => later(() => setCountdown(step), i * 650));
    later(() => setCountdown(null), COUNTDOWN.length * 650 + 900);
    // Sound choreography: rip-cord at "LET IT RIP!", metal clashes while they fight
    later(onPlayLaunch, 1950);
    later(onPlayClash, 2650);
    later(onPlayClash, 3500);
    later(() => {
      setPhase('result');
      onBattleEnd(battleResult.playerWins, starsRef.current);
    }, 4200);
  };

  const pick = (value: number) => {
    if (!equation || picked !== null) return;
    setPicked(value);
    const isCorrect = value === equation.blanks[0].correctValue;
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(newCorrect);
      onPlaySuccess();
    }
    later(() => {
      if (qIndex + 1 >= totalQuestions) {
        launch(newCorrect);
      } else {
        setQIndex(qIndex + 1);
        newQuestion();
      }
    }, isCorrect ? 900 : 1600);
  };

  const playAgain = () => {
    setResult(null);
    setEquation(null);
    setCountdown(null);
    setPhase('intro');
  };

  const handleBack = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
    onBack();
  };

  const charge = correctCount * perCorrect;
  const correctValue = equation?.blanks[0].correctValue;
  // Without the math charge, would he have lost? Then math made the win.
  const mathWonIt = result?.playerWins && result.playerScore - charge < result.opponentScore;
  const perfectCharge = perfectRef.current;

  return (
    <div className="min-h-screen p-4 pb-16 bg-gradient-to-b from-slate-900 via-slate-800 to-indigo-950 text-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={handleBack} className="text-white hover:bg-white/10">
          <ArrowLeft className="mr-2" /> {phase === 'result' ? 'Back to Map' : 'Run Away'}
        </Button>
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1">
          <Zap className="w-5 h-5 text-yellow-400" /> {charge}
        </div>
      </div>

      {/* Intro: VS screen */}
      {phase === 'intro' && (
        <div className="max-w-md mx-auto text-center mt-10">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="bey-float">
              <BeyTop bladeColor={bladeColor} discColor={discColor} tipColor={tipColor} size={110} spinning spinSeconds={1.4} />
            </div>
            <div className="text-5xl font-black text-red-500 bey-pop drop-shadow">VS</div>
            <div className="flex flex-col items-center">
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center text-7xl"
                style={{ background: `radial-gradient(circle, ${opponent.color}55, transparent)`, boxShadow: `0 0 24px ${opponent.color}` }}
              >
                {opponent.emoji}
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-black">{opponent.name}</h1>
          <p className="text-white/70 mb-2">⚡ {opponent.power} vs your {myPower}</p>
          <p className="italic text-lg mb-8">"{opponent.catchphrase}"</p>
          <Button
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-black text-2xl px-8 py-7 rounded-2xl"
            onClick={startCharge}
          >
            ⚡ CHARGE UP!
          </Button>
          <p className="text-white/50 text-sm mt-3">❓ × {totalQuestions} · each one +{perCorrect} ⚡</p>
        </div>
      )}

      {/* Charge phase: math questions */}
      {phase === 'charge' && equation && (
        <div className="max-w-md mx-auto text-center mt-6">
          <div className="text-white/60 mb-2">
            {qIndex + 1} / {totalQuestions}
          </div>
          {/* Charge meter */}
          <div className="relative h-4 bg-white/10 rounded-full mb-8 border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
              style={{ width: `${(correctCount / totalQuestions) * 100}%` }}
            />
            {/* "+N ⚡" floats up after a correct answer */}
            {picked !== null && picked === correctValue && (
              <div key={qIndex} className="absolute right-0 -top-2 text-2xl font-black text-yellow-300 bey-rise pointer-events-none">
                +{perCorrect} ⚡
              </div>
            )}
          </div>

          <div className="text-5xl font-black mb-8 tracking-wide bey-pop" key={qIndex}>
            {equation.display}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {options.map(value => {
              const isPicked = picked === value;
              const isCorrectOption = picked !== null && value === correctValue;
              return (
                <button
                  key={value}
                  onClick={() => pick(value)}
                  disabled={picked !== null}
                  className={cn(
                    'rounded-2xl py-5 text-3xl font-black border-2 transition-all',
                    picked === null && 'bg-white/10 border-white/20 hover:bg-white/20 hover:scale-105',
                    isCorrectOption && 'bg-green-600 border-green-400',
                    isPicked && !isCorrectOption && 'bg-red-600 border-red-400',
                    picked !== null && !isPicked && !isCorrectOption && 'bg-white/5 border-white/10 opacity-50',
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Launch + result: the arena */}
      {(phase === 'launch' || phase === 'result') && result && (
        <div className="max-w-md mx-auto text-center mt-2">
          {phase === 'result' && (
            <div className="relative text-4xl font-black mb-2 bey-pop">
              {result.playerWins ? '🏆 YOU WIN!' : '😮 So close!'}
              {result.playerWins && (
                <>
                  <span className="absolute -left-2 top-0 text-3xl bey-spark">🎉</span>
                  <span className="absolute right-0 -top-3 text-3xl bey-spark" style={{ animationDelay: '0.3s' }}>✨</span>
                  <span className="absolute left-1/4 -bottom-4 text-2xl bey-spark" style={{ animationDelay: '0.6s' }}>⭐</span>
                </>
              )}
            </div>
          )}

          {/* Stadium bowl */}
          <div className={cn('relative mx-auto my-4', phase === 'launch' && 'bey-shake')}>
            <div
              className="relative mx-auto w-80 h-80 max-w-full rounded-full flex items-center justify-around border-4 border-white/20"
              style={{
                background: 'radial-gradient(circle, #475569 0%, #1e293b 50%, #0f172a 78%, #020617 100%)',
                boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8), 0 10px 30px rgba(0,0,0,0.5)',
              }}
            >
              {/* Countdown overlay */}
              {phase === 'launch' && countdown && (
                <div
                  key={countdown}
                  className="absolute inset-0 z-10 flex items-center justify-center text-5xl font-black text-yellow-300 bey-pop drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                >
                  {countdown}
                </div>
              )}

              {/* Sparks and impact flash at the clash point */}
              {phase === 'launch' && (
                <>
                  <div className="absolute inset-0 rounded-full bg-white bey-flash pointer-events-none" style={{ animationDelay: '0.5s' }} />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl bey-spark">💥</span>
                  <span className="absolute left-[42%] top-[38%] text-2xl bey-spark" style={{ animationDelay: '0.3s' }}>⚡</span>
                  <span className="absolute left-[55%] top-[58%] text-2xl bey-spark" style={{ animationDelay: '0.55s' }}>✨</span>
                </>
              )}

              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    phase === 'launch' && 'bey-launch-left',
                    phase === 'result' && (result.playerWins ? 'bey-victory' : 'bey-topple'),
                  )}
                >
                  <BeyTop
                    bladeColor={bladeColor}
                    discColor={discColor}
                    tipColor={tipColor}
                    teeth={bladePart?.teeth ?? 12}
                    motif={bladePart?.motif}
                    size={100}
                    spinning={phase === 'launch' || result.playerWins}
                    spinSeconds={phase === 'launch' ? 0.15 : 0.6}
                  />
                </div>
                <span className="text-xs font-black bg-black/40 rounded-full px-2">YOU</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    phase === 'launch' && 'bey-launch-right',
                    phase === 'result' && (result.playerWins ? 'bey-topple' : 'bey-victory'),
                  )}
                >
                  <BeyTop
                    bladeColor={opponent.color}
                    discColor="#6b7280"
                    tipColor={opponent.color}
                    size={100}
                    teeth={9}
                    motif={opponent.emoji}
                    spinning={phase === 'launch' || !result.playerWins}
                    spinSeconds={phase === 'launch' ? 0.18 : 0.6}
                  />
                </div>
                <span className="text-xs font-black bg-black/40 rounded-full px-2">{opponent.emoji} {opponent.name}</span>
              </div>
            </div>
          </div>

          {phase === 'result' && (
            <>
              {/* Score breakdown — a little extra addition practice */}
              <div className="bg-white/10 rounded-2xl px-4 py-3 mb-3 flex justify-around items-center">
                <div>
                  <div className="text-[11px] text-white/60">YOU · ⚙️ + ⚡ + 🍀</div>
                  <div className="font-black text-xl">
                    {myPower} + {charge} + {result.playerLuck} ={' '}
                    <span className={cn('text-2xl', result.playerWins && 'text-yellow-400')}>{result.playerScore}</span>
                  </div>
                </div>
                <div className="text-white/40 font-black">vs</div>
                <div>
                  <div className="text-[11px] text-white/60">{opponent.emoji} · ⚙️ + 🍀</div>
                  <div className="font-black text-xl">
                    {opponent.power} + {result.opponentLuck} ={' '}
                    <span className={cn('text-2xl', !result.playerWins && 'text-yellow-400')}>{result.opponentScore}</span>
                  </div>
                </div>
              </div>

              {/* Math stars — these go on the map, win or lose */}
              <div className="flex justify-center gap-2 mb-2">
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    className={cn('text-4xl', i < starsRef.current ? 'bey-pop drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]' : 'opacity-25 grayscale')}
                    style={i < starsRef.current ? { animationDelay: `${i * 0.25}s`, animationFillMode: 'backwards' } : undefined}
                  >
                    ⭐
                  </span>
                ))}
              </div>

              {result.playerWins && perfectCharge && (
                <p className="text-lg font-black text-orange-400 mb-1 bey-pop">🔥 PERFECT MATH CHARGE!</p>
              )}
              {mathWonIt && (
                <p className="text-lg font-black text-yellow-300 mb-1 bey-pop">🧠⚡ Your math won this battle!</p>
              )}
              <p className="mb-1 italic text-white/80">
                {result.playerWins ? `"${opponent.defeatLine}"` : `"${opponent.catchphrase}"`}
              </p>
              {result.playerWins ? (
                <p className="text-3xl font-black mb-5 bey-pop text-green-400">+{earnedRef.current} BP!</p>
              ) : (
                <p className="text-xl font-black mb-5 bey-pop text-sky-300">
                  💪 No BP lost — charge up and try again!
                </p>
              )}

              <div className="flex justify-center gap-3">
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-400 text-black font-black" onClick={playAgain}>
                  🔄 Battle Again
                </Button>
                <Button size="lg" variant="secondary" onClick={handleBack}>
                  🗺️ Map
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
