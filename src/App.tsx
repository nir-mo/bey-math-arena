import { useState } from 'react';
import { Home } from '@/Home';
import { ParentSettings } from '@/ParentSettings';
import { BeyMap } from '@/beyblade/BeyMap';
import { BeyWorkshop } from '@/beyblade/BeyWorkshop';
import { BeyBattleScreen } from '@/beyblade/BeyBattleScreen';
import { BeyOpponent, BeySlot, beyOpponents, winPoints } from '@/beyblade/data';
import { useGameState } from '@/hooks/useGameState';
import { useSounds } from '@/hooks/useSounds';

type Screen = 'home' | 'map' | 'workshop' | 'battle' | 'settings';

const App = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [opponent, setOpponent] = useState<BeyOpponent | null>(null);
  const game = useGameState();
  const sounds = useSounds();

  // Stronger opponents pay more, first victories pay best, rematches ask one
  // extra question. Losing never costs points.
  const isRematch = opponent ? game.defeatedBeyOpponents.includes(opponent.id) : false;
  const winReward = opponent
    ? winPoints(Math.max(0, beyOpponents.findIndex(o => o.id === opponent.id)), !isRematch)
    : 0;

  const handleBattleEnd = (won: boolean, stars: number) => {
    if (!opponent) return;
    // Math stars count win or lose — the math effort is never wasted
    game.recordBeyStars(opponent.id, stars);
    if (!won) return;
    game.addBeyPoints(winReward);
    game.defeatBeyOpponent(opponent.id);
    sounds.playVictory();
  };

  const handleBuy = (slot: BeySlot, partId: string, price: number): boolean => {
    const bought = game.buyBeyPart(slot, partId, price);
    if (bought) sounds.playSuccess();
    return bought;
  };

  return (
    <>
      {screen === 'home' && (
        <Home
          beyPoints={game.beyPoints}
          defeatedCount={game.defeatedBeyOpponents.length}
          ownedPartsCount={game.ownedBeyParts.length}
          equippedBeyParts={game.equippedBeyParts}
          onNavigate={setScreen}
        />
      )}

      {screen === 'map' && (
        <BeyMap
          beyPoints={game.beyPoints}
          beyPointsEarned={game.beyPointsEarned}
          beyStars={game.beyStars}
          defeatedBeyOpponents={game.defeatedBeyOpponents}
          equippedBeyParts={game.equippedBeyParts}
          onSelectOpponent={o => {
            setOpponent(o);
            setScreen('battle');
          }}
          onOpenWorkshop={() => setScreen('workshop')}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'workshop' && (
        <BeyWorkshop
          beyPoints={game.beyPoints}
          ownedBeyParts={game.ownedBeyParts}
          equippedBeyParts={game.equippedBeyParts}
          onBuy={handleBuy}
          onEquip={game.equipBeyPart}
          onBack={() => setScreen('map')}
        />
      )}

      {screen === 'battle' && opponent && (
        <BeyBattleScreen
          opponent={opponent}
          equippedBeyParts={game.equippedBeyParts}
          settings={game.settings}
          winReward={winReward}
          isRematch={isRematch}
          onBattleEnd={handleBattleEnd}
          onBack={() => {
            setOpponent(null);
            setScreen('map');
          }}
          onPlaySuccess={sounds.playSuccess}
          onPlayLaunch={sounds.playLaunch}
          onPlayClash={sounds.playClash}
        />
      )}

      {screen === 'settings' && (
        <ParentSettings
          settings={game.settings}
          soundSettings={sounds.soundSettings}
          onUpdateSettings={game.updateSettings}
          onUpdateSoundSettings={sounds.updateSoundSettings}
          onResetProgress={game.resetProgress}
          onBack={() => setScreen('home')}
        />
      )}
    </>
  );
};

export default App;
