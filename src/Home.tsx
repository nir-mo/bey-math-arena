import { Button } from '@/components/ui/button';
import { BeyTop } from '@/beyblade/BeyTop';
import { beyOpponents, beyParts, getBeyPart, partsPower } from '@/beyblade/data';
import { BeyEquipped } from '@/hooks/useGameState';
import { Lock, Trophy, Wrench, Zap } from 'lucide-react';
import '@/beyblade/bey.css';

interface HomeProps {
  beyPoints: number;
  defeatedCount: number;
  ownedPartsCount: number;
  equippedBeyParts: BeyEquipped;
  onNavigate: (screen: 'map' | 'workshop' | 'settings') => void;
}

export const Home = ({ beyPoints, defeatedCount, ownedPartsCount, equippedBeyParts, onNavigate }: HomeProps) => {
  const bladePart = getBeyPart(equippedBeyParts.blade);
  const myPower = partsPower([equippedBeyParts.blade, equippedBeyParts.disc, equippedBeyParts.tip]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden">
      {/* Hero beyblade */}
      <div className="bey-float mb-6">
        <BeyTop
          bladeColor={bladePart?.color ?? '#ef4444'}
          discColor={getBeyPart(equippedBeyParts.disc)?.color ?? '#9ca3af'}
          tipColor={getBeyPart(equippedBeyParts.tip)?.color ?? '#22c55e'}
          teeth={bladePart?.teeth ?? 12}
          motif={bladePart?.motif}
          size={170}
          spinning
          spinSeconds={2.5}
        />
      </div>

      <h1 className="text-5xl font-black text-center leading-tight mb-1 drop-shadow-[0_0_18px_rgba(250,204,21,0.45)]">
        ⚡ BEY MATH
        <br />
        ARENA
      </h1>
      <p className="text-white/60 mb-6">Solve math · Charge up · LET IT RIP! 🚀</p>

      {/* Stats */}
      <div className="flex gap-3 mb-8">
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1.5">
          <Zap className="w-5 h-5 text-yellow-400" /> {beyPoints} BP
        </div>
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1.5">
          <Trophy className="w-5 h-5 text-yellow-400" /> {defeatedCount}/{beyOpponents.length}
        </div>
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1.5">
          ⚙️ {myPower}
        </div>
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1.5">
          🛠️ {ownedPartsCount}/{beyParts.length}
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-xs space-y-3">
        <Button
          size="lg"
          className="w-full py-7 text-2xl font-black rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white shadow-[0_0_24px_rgba(239,68,68,0.4)]"
          onClick={() => onNavigate('map')}
        >
          🗺️ ADVENTURE!
        </Button>
        <Button
          size="lg"
          className="w-full py-6 text-xl font-black rounded-2xl bg-cyan-700 hover:bg-cyan-600 text-white"
          onClick={() => onNavigate('workshop')}
        >
          <Wrench className="w-5 h-5 mr-1" /> Workshop
        </Button>
      </div>

      {/* Parents */}
      <Button
        variant="ghost"
        size="sm"
        className="mt-10 text-white/40 hover:text-white hover:bg-white/10"
        onClick={() => onNavigate('settings')}
      >
        <Lock className="w-4 h-4 mr-1" /> Parents
      </Button>
    </div>
  );
};
