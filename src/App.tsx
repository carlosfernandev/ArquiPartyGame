import { useGameState } from '@/hooks/useGameState';
import { MainMenu } from '@/components/MainMenu';
import { BoardGame } from '@/components/BoardGame';
import { MazeGame } from '@/components/MazeGame';
import { MemoryGame } from '@/components/MemoryGame';
import { RushGame } from '@/components/RushGame';
import { GameOver } from '@/components/GameOver';
import './App.css';

function App() {
  const {
    state,
    navigateTo,
    startGame,
    addScore,
    loseLife,
    endGame,
    setPlayerName,
    resetProgress,
  } = useGameState();

  const handleRestart = () => {
    startGame(state.currentGame);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {state.currentScreen === 'menu' && (
        <MainMenu
          gameState={state}
          onStartGame={startGame}
          onSetPlayerName={setPlayerName}
          onResetProgress={resetProgress}
        />
      )}

      {state.currentScreen === 'board' && (
        <BoardGame
          gameState={state}
          onAddScore={addScore}
          onLoseLife={loseLife}
          onEndGame={endGame}
          onNavigate={navigateTo}
        />
      )}

      {state.currentScreen === 'maze' && (
        <MazeGame
          gameState={state}
          onAddScore={addScore}
          onLoseLife={loseLife}
          onEndGame={endGame}
          onNavigate={navigateTo}
        />
      )}

      {state.currentScreen === 'memory' && (
        <MemoryGame
          gameState={state}
          onAddScore={addScore}
          onLoseLife={loseLife}
          onEndGame={endGame}
          onNavigate={navigateTo}
        />
      )}

      {state.currentScreen === 'rush' && (
        <RushGame
          gameState={state}
          onAddScore={addScore}
          onLoseLife={loseLife}
          onEndGame={endGame}
          onNavigate={navigateTo}
        />
      )}

      {state.currentScreen === 'gameover' && (
        <GameOver
          gameState={state}
          onRestart={handleRestart}
          onMenu={() => navigateTo('menu')}
        />
      )}
    </div>
  );
}

export default App;
