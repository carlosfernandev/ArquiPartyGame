import { useState, useCallback } from 'react';

export interface GameState {
  currentScreen: 'menu' | 'board' | 'maze' | 'memory' | 'rush' | 'gameover' | 'tutorial';
  score: number;
  lives: number;
  streak: number;
  totalCorrect: number;
  totalWrong: number;
  currentGame: string;
  gameResult: 'win' | 'lose' | null;
  playerName: string;
  highScores: HighScore[];
  selectedUnit: 1 | 2 | 'both';
  selectedDifficulty: 'easy' | 'medium' | 'hard' | 'all';
}

export interface HighScore {
  game: string;
  score: number;
  date: string;
  player: string;
}

const initialState: GameState = {
  currentScreen: 'menu',
  score: 0,
  lives: 5,
  streak: 0,
  totalCorrect: 0,
  totalWrong: 0,
  currentGame: '',
  gameResult: null,
  playerName: 'Jugador',
  highScores: [],
  selectedUnit: 'both',
  selectedDifficulty: 'all',
};

export function useGameState() {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('arquiparty-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...initialState, ...parsed, currentScreen: 'menu' };
      } catch { /* ignore */ }
    }
    return initialState;
  });

  const navigateTo = useCallback((screen: GameState['currentScreen']) => {
    setState(prev => ({ ...prev, currentScreen: screen }));
  }, []);

  const startGame = useCallback((
    gameId: string,
    unit: 1 | 2 | 'both' = 'both',
    difficulty: 'easy' | 'medium' | 'hard' | 'all' = 'all'
  ) => {
    setState(prev => ({
      ...prev,
      currentScreen: gameId as GameState['currentScreen'],
      currentGame: gameId,
      selectedUnit: unit,
      selectedDifficulty: difficulty,
      score: 0,
      lives: 5,
      streak: 0,
      totalCorrect: 0,
      totalWrong: 0,
      gameResult: null,
    }));
  }, []);

  const addScore = useCallback((points: number) => {
    setState(prev => {
      const newStreak = prev.streak + 1;
      const streakBonus = newStreak >= 3 ? Math.floor(points * 0.5) : 0;
      return {
        ...prev,
        score: prev.score + points + streakBonus,
        streak: newStreak,
        totalCorrect: prev.totalCorrect + 1,
      };
    });
  }, []);

  const loseLife = useCallback(() => {
    setState(prev => {
      const newLives = prev.lives - 1;
      return {
        ...prev,
        lives: newLives,
        streak: 0,
        totalWrong: prev.totalWrong + 1,
        gameResult: newLives <= 0 ? 'lose' : prev.gameResult,
        currentScreen: newLives <= 0 ? 'gameover' : prev.currentScreen,
      };
    });
  }, []);

  const endGame = useCallback((result: 'win' | 'lose', finalScore?: number) => {
    setState(prev => {
      const score = finalScore ?? prev.score;
      const newHighScore: HighScore = {
        game: prev.currentGame,
        score,
        date: new Date().toLocaleDateString(),
        player: prev.playerName,
      };
      const newHighScores = [...prev.highScores, newHighScore]
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);
      
      const newState = {
        ...prev,
        score,
        gameResult: result,
        currentScreen: 'gameover' as const,
        highScores: newHighScores,
      };
      
      localStorage.setItem('arquiparty-state', JSON.stringify({
        playerName: newState.playerName,
        highScores: newState.highScores,
      }));
      
      return newState;
    });
  }, []);

  const setPlayerName = useCallback((name: string) => {
    setState(prev => ({ ...prev, playerName: name }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(prev => ({
      ...initialState,
      playerName: prev.playerName,
    }));
    localStorage.removeItem('arquiparty-state');
  }, []);

  return {
    state,
    navigateTo,
    startGame,
    addScore,
    loseLife,
    endGame,
    setPlayerName,
    resetProgress,
  };
}
