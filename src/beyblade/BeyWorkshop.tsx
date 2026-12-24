import { Button } from '@/components/ui/button';
import { BeyTop } from './BeyTop';
import { PartIcon } from './PartIcon';
import { beyParts, getBeyPart, partsPower, SLOT_INFO, BeySlot } from './data';
import { BeyEquipped } from '@/hooks/useGameState';
import { ArrowLeft, Check, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import './bey.css';

interface BeyWorkshopProps {
  beyPoints: number;
  ownedBeyParts: string[];
  equippedBeyParts: BeyEquipped;
  onBuy: (slot: BeySlot, partId: string, price: number) => boolean;
  onEquip: (slot: BeySlot, partId: string) => void;
  onBack: () => void;
}

export const BeyWorkshop = ({
  beyPoints,
  ownedBeyParts,
  equippedBeyParts,
  onBuy,
  onEquip,
  onBack,
}: BeyWorkshopProps) => {
  const myPower = partsPower([equippedBeyParts.blade, equippedBeyParts.disc, equippedBeyParts.tip]);

  return (
    <div className="min-h-screen p-4 pb-16 bg-gradient-to-b from-slate-900 via-slate-800 to-indigo-950 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/10">
          <ArrowLeft className="mr-2" /> Back
        </Button>
        <div className="bg-white/10 rounded-full px-4 py-2 font-black flex items-center gap-1">
          <Zap className="w-5 h-5 text-yellow-400" /> {beyPoints} BP
        </div>
      </div>

      {/* Preview */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-black mb-3">🛠️ Workshop</h1>
        <div className="flex items-center justify-center gap-6">
          <div className="bey-float">
            <BeyTop
              bladeColor={getBeyPart(equippedBeyParts.blade)?.color ?? '#ef4444'}
              discColor={getBeyPart(equippedBeyParts.disc)?.color ?? '#9ca3af'}
              tipColor={getBeyPart(equippedBeyParts.tip)?.color ?? '#22c55e'}
              teeth={getBeyPart(equippedBeyParts.blade)?.teeth ?? 12}
              motif={getBeyPart(equippedBeyParts.blade)?.motif}
              size={130}
              spinning
              spinSeconds={3}
            />
          </div>
          <div className="text-left">
            <div className="text-sm text-white/60">Total Power</div>
            <div className="text-4xl font-black text-yellow-400">{myPower} ⚡</div>
          </div>
        </div>
      </div>

      {/* Parts by slot */}
      <div className="max-w-md mx-auto space-y-7">
        {(Object.keys(SLOT_INFO) as BeySlot[]).map(slot => (
          <section key={slot}>
            <h2 className="text-lg font-black mb-3">
              {SLOT_INFO[slot].emoji} {SLOT_INFO[slot].stat}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {beyParts
                .filter(part => part.slot === slot)
                .map(part => {
                  const owned = ownedBeyParts.includes(part.id);
                  const equipped = equippedBeyParts[slot] === part.id;
                  const affordable = beyPoints >= part.price;
                  const clickable = equipped ? false : owned ? true : affordable;
                  return (
                    <button
                      key={part.id}
                      disabled={!clickable && !equipped}
                      onClick={() => {
                        if (equipped) return;
                        if (owned) onEquip(slot, part.id);
                        else onBuy(slot, part.id, part.price);
                      }}
                      className={cn(
                        'rounded-2xl p-3 flex flex-col items-center gap-1.5 border-2 transition-all',
                        equipped
                          ? 'bg-white/15 border-yellow-400 shadow-[0_0_14px_rgba(250,204,21,0.35)]'
                          : clickable
                            ? 'bg-white/5 border-white/15 hover:bg-white/10 hover:scale-[1.03] active:scale-95'
                            : 'bg-white/5 border-white/10 opacity-45',
                      )}
                    >
                      <PartIcon slot={slot} color={part.color} size={60} motif={part.motif} teeth={part.teeth} />
                      <div className="font-bold text-sm leading-tight">{part.name}</div>
                      <div className="text-xs font-black text-yellow-400">+{part.power} ⚡</div>
                      {equipped ? (
                        <span className="flex items-center gap-1 text-yellow-400 font-black text-xs">
                          <Check className="w-3.5 h-3.5" /> ON
                        </span>
                      ) : owned ? (
                        <span className="text-xs font-bold bg-white/15 rounded-full px-3 py-0.5">Equip</span>
                      ) : (
                        <span
                          className={cn(
                            'text-xs font-black rounded-full px-3 py-0.5',
                            affordable ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white/60',
                          )}
                        >
                          ⚡ {part.price}
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
