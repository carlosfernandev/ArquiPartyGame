import { useState, useEffect, useCallback, useMemo } from "react";
import { memoryPairs } from "@/data/MemoryPairs";
import type { MemoryPair } from "@/interfaces/MemoryPairs.interface";
import { sounds } from "@/utils/sounds";
import type { GameState } from "@/hooks/useGameState";
import { ArrowLeft, Star, Zap, RotateCcw, Clock } from "lucide-react";

interface Card {
  id: number;
  pairId: number;
  content: string;
  isConcept: boolean;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

interface MemoryGameProps {
  gameState: GameState;
  onAddScore: (points: number) => void;
  onLoseLife: () => void;
  onEndGame: (result: "win" | "lose", score?: number) => void;
  onNavigate: (screen: GameState["currentScreen"]) => void;
}

function createCards(pairs: MemoryPair[]): Card[] {
  const selected = [...pairs].sort(() => Math.random() - 0.5).slice(0, 8);
  const cards: Card[] = [];

  selected.forEach((pair, idx) => {
    cards.push({
      id: idx * 2,
      pairId: pair.id,
      content: pair.concept,
      isConcept: true,
      emoji: pair.emoji,
      flipped: false,
      matched: false,
    });
    cards.push({
      id: idx * 2 + 1,
      pairId: pair.id,
      content: pair.definition,
      isConcept: false,
      emoji: pair.emoji,
      flipped: false,
      matched: false,
    });
  });

  return cards.sort(() => Math.random() - 0.5);
}

export function MemoryGame({
  gameState,
  onAddScore,
  onEndGame,
  onNavigate,
}: MemoryGameProps) {
  const filteredPairs = useMemo(() => {
    if (gameState.selectedUnit === 1) {
      return memoryPairs.filter((p) => p.unit === 1);
    } else if (gameState.selectedUnit === 2) {
      return memoryPairs.filter((p) => p.unit === 2);
    } else {
      return memoryPairs;
    }
  }, [gameState.selectedUnit]);

  const [cards, setCards] = useState(() => createCards(filteredPairs));
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [localScore, setLocalScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [gameActive, setGameActive] = useState(true);

  // Timer
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          sounds.lose();
          setGameActive(false);
          setTimeout(() => onEndGame("lose", localScore), 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, timeLeft, localScore, onEndGame]);

  const handleCardClick = useCallback(
    (cardId: number) => {
      if (!gameActive || isChecking) return;

      const card = cards.find((c) => c.id === cardId);
      if (!card || card.flipped || card.matched) return;
      if (flippedCards.length >= 2) return;

      sounds.flip();

      const newFlipped = [...flippedCards, cardId];
      setFlippedCards(newFlipped);

      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, flipped: true } : c)),
      );

      if (newFlipped.length === 2) {
        setIsChecking(true);
        setMoves((prev) => prev + 1);

        const card1 = cards.find((c) => c.id === newFlipped[0])!;
        const card2 = cards.find((c) => c.id === newFlipped[1])!;

        if (card1.pairId === card2.pairId) {
          // Match!
          setTimeout(() => {
            sounds.match();
            const moveBonus = Math.max(10, 50 - moves * 2);
            setLocalScore((prev) => prev + moveBonus);
            onAddScore(moveBonus);

            setCards((prev) =>
              prev.map((c) =>
                c.id === card1.id || c.id === card2.id
                  ? { ...c, matched: true }
                  : c,
              ),
            );
            setFlippedCards([]);
            setIsChecking(false);

            setMessage(`🎉 ¡Pareja encontrada! +${moveBonus} pts`);
            setShowMessage(true);
            setTimeout(() => setShowMessage(false), 1500);

            // Check win
            const allMatched = cards.every(
              (c) => c.id === card1.id || c.id === card2.id || c.matched,
            );
            if (
              allMatched ||
              cards.filter((c) => c.matched).length + 2 === cards.length
            ) {
              sounds.win();
              const timeBonus = timeLeft * 5;
              const finalScore = localScore + moveBonus + timeBonus + 100;
              setGameActive(false);
              setTimeout(() => onEndGame("win", finalScore), 1500);
            }
          }, 600);
        } else {
          // No match
          setTimeout(() => {
            sounds.wrong();
            setCards((prev) =>
              prev.map((c) =>
                c.id === card1.id || c.id === card2.id
                  ? { ...c, flipped: false }
                  : c,
              ),
            );
            setFlippedCards([]);
            setIsChecking(false);
          }, 1000);
        }
      }
    },
    [
      cards,
      flippedCards,
      gameActive,
      isChecking,
      moves,
      onAddScore,
      localScore,
      timeLeft,
      onEndGame,
    ],
  );

  const resetGame = () => {
    sounds.click();
    setCards(createCards(filteredPairs));
    setFlippedCards([]);
    setLocalScore(0);
    setMoves(0);
    setTimeLeft(120);
    setMessage("");
    setShowMessage(false);
    setIsChecking(false);
    setGameActive(true);
  };

  const timerPercent = (timeLeft / 120) * 100;
  const timerClass =
    timerPercent > 50 ? "high" : timerPercent > 25 ? "medium" : "low";
  const matchedCount = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-950 to-gray-900 text-white p-4">
      {/* HUD */}
      <div className="max-w-lg mx-auto mb-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate("menu")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
          >
            <ArrowLeft size={18} /> Menú
          </button>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400" />
              <span className="font-bold">{localScore}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap size={16} className="text-blue-400" />
              <span className="font-bold">{moves}</span>
            </div>
          </div>

          <button
            onClick={resetGame}
            className="p-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
            title="Nuevo juego"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 mb-2">
          <Clock
            size={14}
            className={timerPercent <= 10 ? "text-red-400" : "text-gray-400"}
          />
          <div className="flex-1 timer-bar-container">
            <div
              className={`timer-bar ${timerClass}`}
              style={{ width: `${timerPercent}%` }}
            />
          </div>
          <span
            className={`text-sm ${timerPercent <= 10 ? "text-red-400 font-bold" : "text-gray-400"}`}
          >
            {timeLeft}s
          </span>
        </div>

        <p className="text-center text-gray-400 text-sm">
          Empareja conceptos con sus definiciones • {matchedCount}/
          {cards.length / 2} parejas
        </p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-lg mx-auto">
        <div className="grid grid-cols-4 gap-3">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`memory-card aspect-[3/4] ${card.flipped ? "flipped" : ""} ${card.matched ? "matched" : ""} ${!card.matched && gameActive ? "cursor-pointer" : ""}`}
            >
              <div className="memory-card-inner">
                {/* Front (hidden face) */}
                <div className="memory-card-front">
                  <span className="text-2xl">?</span>
                </div>
                {/* Back (revealed face) */}
                <div className="memory-card-back">
                  <div className="text-center">
                    <span className="text-xl mb-1 block">{card.emoji}</span>
                    <span className="text-xs font-bold leading-tight">
                      {card.content}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-lg mx-auto mt-6">
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>
            Parejas encontradas: {matchedCount}/{cards.length / 2}
          </span>
          <span>Movimientos: {moves}</span>
        </div>
        <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 transition-all"
            style={{ width: `${(matchedCount / (cards.length / 2)) * 100}%` }}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-lg mx-auto mt-4 bg-gray-800/50 rounded-xl p-4">
        <h3 className="text-sm font-bold mb-2 text-gray-300">
          Conceptos en el juego:
        </h3>
        <div className="grid grid-cols-2 gap-1 text-xs text-gray-400">
          {filteredPairs.slice(0, 8).map((pair) => (
            <div key={pair.id} className="flex items-center gap-1">
              <span>{pair.emoji}</span>
              <span>
                {pair.concept} = {pair.definition}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Message Toast */}
      {showMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-700 rounded-2xl px-6 py-4 shadow-2xl z-40 animate-bounce-in">
          <p className="text-lg font-bold text-center">{message}</p>
        </div>
      )}
    </div>
  );
}
