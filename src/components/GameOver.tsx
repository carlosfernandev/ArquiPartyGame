import { useEffect } from 'react';
import type { GameState } from '@/hooks/useGameState';
import { sounds } from '@/utils/sounds';
import { Trophy, Home, RotateCcw, Star, Heart, Target, Award } from 'lucide-react';

interface GameOverProps {
  gameState: GameState;
  onRestart: () => void;
  onMenu: () => void;
}

export function GameOver({ gameState, onRestart, onMenu }: GameOverProps) {
  const isWin = gameState.gameResult === 'win';
  const accuracy = gameState.totalCorrect + gameState.totalWrong > 0 
    ? Math.round((gameState.totalCorrect / (gameState.totalCorrect + gameState.totalWrong)) * 100)
    : 0;

  useEffect(() => {
    if (isWin) {
      sounds.win();
    } else {
      sounds.lose();
    }
  }, [isWin]);

  // Generate confetti
  useEffect(() => {
    if (!isWin) return;
    
    const colors = ['#fbbf24', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#10b981', '#ec4899'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      piece.style.width = `${8 + Math.random() * 8}px`;
      piece.style.height = `${8 + Math.random() * 8}px`;
      piece.style.animationDelay = `${Math.random() * 2}s`;
      piece.style.animationDuration = `${2 + Math.random() * 2}s`;
      document.body.appendChild(piece);
      
      setTimeout(() => piece.remove(), 5000);
    }
  }, [isWin]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Result Card */}
        <div className={`rounded-3xl p-8 text-center animate-bounce-in ${
          isWin 
            ? 'bg-gradient-to-br from-yellow-900/50 to-amber-900/30 border-2 border-yellow-600' 
            : 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700'
        }`}>
          {/* Icon */}
          <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center ${
            isWin ? 'bg-yellow-600 animate-float' : 'bg-gray-700'
          }`}>
            {isWin ? (
              <Trophy size={48} className="text-yellow-200" />
            ) : (
              <Target size={48} className="text-gray-400" />
            )}
          </div>

          {/* Title */}
          <h1 className={`text-4xl font-black mb-2 ${
            isWin 
              ? 'bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent'
              : 'text-gray-300'
          }`}>
            {isWin ? '¡Victoria!' : 'Game Over'}
          </h1>
          
          <p className="text-gray-400 mb-6">
            {isWin 
              ? '¡Excelente trabajo! Has demostrado tus conocimientos.' 
              : 'No te rindas, ¡sigue practicando!'}
          </p>

          {/* Score */}
          <div className="bg-gray-900/50 rounded-2xl p-4 mb-6">
            <div className="text-5xl font-black text-white mb-1">{gameState.score}</div>
            <div className="text-sm text-gray-400">puntos totales</div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-gray-900/50 rounded-xl p-3">
              <Star size={20} className="text-yellow-400 mx-auto mb-1" />
              <div className="text-xl font-bold">{gameState.totalCorrect}</div>
              <div className="text-xs text-gray-500">Correctas</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-3">
              <Heart size={20} className="text-red-500 mx-auto mb-1" />
              <div className="text-xl font-bold">{gameState.totalWrong}</div>
              <div className="text-xs text-gray-500">Incorrectas</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-3">
              <Award size={20} className="text-blue-400 mx-auto mb-1" />
              <div className="text-xl font-bold">{accuracy}%</div>
              <div className="text-xs text-gray-500">Precisión</div>
            </div>
          </div>

          {/* Best Streak */}
          {gameState.streak > 2 && (
            <div className="bg-purple-900/30 border border-purple-700 rounded-xl p-3 mb-6 flex items-center justify-center gap-2">
              <span className="text-purple-400">🔥</span>
              <span className="text-purple-300 font-bold">Mejor racha: {gameState.streak}</span>
            </div>
          )}

          {/* Game Mode */}
          <p className="text-sm text-gray-500 mb-6 capitalize">
            Modo: {gameState.currentGame}
          </p>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={onRestart}
              className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] ${
                isWin
                  ? 'bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'
              }`}
            >
              <RotateCcw size={20} /> Jugar de Nuevo
            </button>
            
            <button
              onClick={onMenu}
              className="w-full py-4 rounded-2xl font-bold text-lg bg-gray-800 hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
            >
              <Home size={20} /> Menú Principal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
