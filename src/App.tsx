import { useState } from 'react';
import { Home } from '@/Home';
import { ParentSettings } from '@/ParentSettings';
import { BeyMap } from '@/beyblade/BeyMap';
import { BeyWorkshop } from '@/beyblade/BeyWorkshop';
import { BeyBattleScreen } from '@/beyblade/BeyBattleScreen';
import { BeyOpponent, BeySlot, BEY_WIN_POINTS, BEY_LOSS_POINTS } from '@/beyblade/data';
import { useGameState } from '@/hooks/useGameState';
import { useSounds } from '@/hooks/useSounds';

type Screen = 'home' | 'map' | 'workshop' | 'battle' | 'settings';

const App = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [opponent, setOpponent] = useState<BeyOpponent | null>(null);
  const game = useGameState();
  const sounds = useSounds();

  const handleBattleEnd = (won: boolean) => {
    if (!opponent) return;
    if (won) {
      game.defeatBeyOpponent(opponent.id);
      game.addBeyPoints(BEY_WIN_POINTS);
      sounds.playVictory();
    } else {
      game.addBeyPoints(-BEY_LOSS_POINTS);
      sounds.playDefeat();
    }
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
          equippedBeyParts={game.equippedBeyParts}
          onNavigate={setScreen}
        />
      )}

      {screen === 'map' && (
        <BeyMap
          beyPoints={game.beyPoints}
          beyPointsEarned={game.beyPointsEarned}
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
          onBattleEnd={handleBattleEnd}
          onBack={() => {
            setOpponent(null);
            setScreen('map');
          }}
          onPlaySuccess={sounds.playSuccess}
          onPlayMistake={sounds.playMistake}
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
