import { useState, useEffect, useCallback, useMemo } from "react";
import { questionsU1 } from "@/data/QuestionsU1";
import { questionsU2 } from "@/data/QuestionsU2";
import { boardSpaces } from "@/data/BoardSpacesData";
import type { Question } from "@/interfaces/Question.interface";
import { QuestionCard } from "./QuestionCard";
import { sounds } from "@/utils/sounds";
import type { GameState } from "@/hooks/useGameState";
import { ArrowLeft, Home, Heart, Star, Zap, Dices } from "lucide-react";
 
interface BoardGameProps {
  gameState: GameState;
  onAddScore: (points: number) => void;
  onLoseLife: () => void;
  onEndGame: (result: "win" | "lose", score?: number) => void;
  onNavigate: (screen: GameState["currentScreen"]) => void;
}
 
export function BoardGame({
  gameState,
  onAddScore,
  onLoseLife,
  onEndGame,
  onNavigate,
}: BoardGameProps) {
  const questionsPool = useMemo(() => {
    let pool: Question[] = [];
    if (gameState.selectedUnit === 1) {
      pool = questionsU1;
    } else if (gameState.selectedUnit === 2) {
      pool = questionsU2;
    } else {
      pool = [...questionsU1, ...questionsU2];
    }

    let filtered = pool;
    if (gameState.selectedDifficulty !== "all") {
      filtered = pool.filter((q) => q.difficulty === gameState.selectedDifficulty);
    }
    return filtered.length > 0 ? filtered : pool;
  }, [gameState.selectedUnit, gameState.selectedDifficulty]);

  const [playerPos, setPlayerPos] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [diceValue, setDiceValue] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [message, setMessage] = useState("");
  const [visitedSpaces, setVisitedSpaces] = useState<number[]>([0]);
  const [localScore, setLocalScore] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [usedQuestions, setUsedQuestions] = useState<number[]>([]);
 
  const selectUnusedQuestion = useCallback(
    (topic?: string) => {
      let pool = topic ? questionsPool.filter((q) => q.topic === topic) : questionsPool;
 
      if (pool.length === 0) {
        pool = questionsPool;
      }
 
      let available = pool.filter((q) => !usedQuestions.includes(q.id));
      if (available.length === 0) {
        const poolIds = pool.map((q) => q.id);
        setUsedQuestions((prev) => prev.filter((id) => !poolIds.includes(id)));
        available = pool;
      }
 
      const selected = available[Math.floor(Math.random() * available.length)];
      if (selected) {
        setUsedQuestions((prev) => [...prev, selected.id]);
      }
      return selected;
    },
    [usedQuestions, questionsPool],
  );

  const rollDice = () => {
    if (isRolling || showQuestion) return;

    sounds.dice();
    setIsRolling(true);
    setDiceValue(0);

    // Animate dice
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls >= 10) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);

        // Move player
        const newPos = Math.min(playerPos + finalValue, boardSpaces.length - 1);

        setTimeout(() => {
          movePlayer(newPos);
        }, 500);
      }
    }, 100);
  };

  const movePlayer = (newPos: number) => {
    sounds.move();
    setPlayerPos(newPos);

    if (!visitedSpaces.includes(newPos)) {
      setVisitedSpaces((prev) => [...prev, newPos]);
    }

    const space = boardSpaces[newPos];

    // Check for finish
    if (space.type === "finish") {
      sounds.win();
      setMessage("¡Felicidades! ¡Has llegado a la meta!");
      setShowMessage(true);
      setTimeout(() => {
        onEndGame("win", localScore + 500);
      }, 2000);
      return;
    }

    // Handle space types
    if (space.type === "bonus") {
      sounds.bonus();
      const bonusPoints = 50;
      setLocalScore((prev) => prev + bonusPoints);
      setMessage(`⭐ ¡Casilla Bonus! +${bonusPoints} puntos`);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);
      return;
    }

    if (space.type === "trap") {
      sounds.wrong();
      const trapMsg = [
        "🕳️ ¡Trampa! Pierdes una vida",
        "⚡ ¡Obstáculo! -20 puntos",
        "💀 ¡Cuidado! Penalización",
      ][Math.floor(Math.random() * 3)];
      setMessage(trapMsg);
      setShowMessage(true);
      if (trapMsg.includes("vida")) {
        onLoseLife();
      } else {
        setLocalScore((prev) => Math.max(0, prev - 20));
      }
      setTimeout(() => setShowMessage(false), 2000);
      return;
    }

    if (space.type === "challenge") {
      const challengeQ = selectUnusedQuestion();
      if (challengeQ) {
        setCurrentQuestion(challengeQ);
        setShowQuestion(true);
      }
      return;
    }

    // Normal space - show question
    if (space.topic) {
      const question = selectUnusedQuestion(space.topic);
      if (question) {
        setCurrentQuestion(question);
        setShowQuestion(true);
      }
    }
  };

  const handleAnswer = (correct: boolean) => {
    setShowQuestion(false);

    if (correct) {
      const points =
        currentQuestion?.difficulty === "easy"
          ? 30
          : currentQuestion?.difficulty === "medium"
            ? 50
            : 80;
      setLocalScore((prev) => prev + points);
      onAddScore(points);
      sounds.correct();
      setMessage(`✅ ¡Correcto! +${points} puntos`);
    } else {
      onLoseLife();
      sounds.wrong();
      setMessage("❌ Incorrecto... Pierdes una vida");
    }

    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  // Check lives
  useEffect(() => {
    if (gameState.lives <= 0) {
      onEndGame("lose", localScore);
    }
  }, [gameState.lives]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-4">
      {/* HUD */}
      <div className="max-w-3xl mx-auto mb-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate("menu")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
          >
            <ArrowLeft size={18} /> Menú
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Heart size={18} className="text-red-500" />
              <span className="font-bold">{gameState.lives}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={18} className="text-yellow-400" />
              <span className="font-bold">{localScore}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap size={18} className="text-blue-400" />
              <span className="font-bold">{gameState.streak}</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate("menu")}
            className="p-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
          >
            <Home size={18} />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Inicio</span>
            <span>
              Casilla {playerPos + 1} / {boardSpaces.length}
            </span>
            <span>Meta</span>
          </div>
          <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
              style={{
                width: `${((playerPos + 1) / boardSpaces.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Dice */}
      <div className="text-center mb-4">
        <button
          onClick={rollDice}
          disabled={isRolling || showQuestion}
          className={`w-20 h-20 rounded-2xl text-4xl flex items-center justify-center mx-auto transition-all ${
            isRolling
              ? "animate-dice-roll bg-gradient-to-br from-purple-600 to-blue-600"
              : showQuestion
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-gradient-to-br from-blue-500 to-purple-600 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30"
          }`}
        >
          {diceValue > 0 ? (
            <span className="font-black text-white">{diceValue}</span>
          ) : (
            <Dices size={36} />
          )}
        </button>
        <p className="text-sm text-gray-400 mt-2">
          {isRolling
            ? "Lanzando..."
            : showQuestion
              ? "Responde la pregunta"
              : "Haz clic para lanzar el dado"}
        </p>
      </div>

      {/* Board */}
      <div className="max-w-2xl mx-auto mb-4">
        <div className="grid grid-cols-6 gap-2">
          {boardSpaces.map((space, index) => {
            const isPlayerHere = playerPos === index;
            const isVisited = visitedSpaces.includes(index);

            return (
              <div
                key={space.id}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-center transition-all duration-300 ${
                  space.type === "start"
                    ? "bg-gradient-to-br from-green-600 to-green-700"
                    : space.type === "finish"
                      ? "bg-gradient-to-br from-yellow-500 to-orange-600"
                      : space.type === "bonus"
                        ? "bg-gradient-to-br from-purple-500 to-pink-600"
                        : space.type === "trap"
                          ? "bg-gradient-to-br from-red-600 to-red-700"
                          : space.type === "challenge"
                            ? "bg-gradient-to-br from-orange-500 to-red-500"
                            : "bg-gradient-to-br from-blue-600 to-blue-700"
                } ${isPlayerHere ? "ring-3 ring-yellow-400 scale-110 z-10 shadow-lg shadow-yellow-400/50" : ""} ${
                  isVisited && !isPlayerHere ? "opacity-60" : ""
                } ${index > playerPos + 6 ? "opacity-40" : ""}`}
              >
                <span className="text-lg">{space.emoji}</span>
                <span className="text-[8px] font-bold leading-tight">
                  {space.label}
                </span>
                {isPlayerHere && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-player-bounce">
                    <span className="text-sm">🎮</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Question Modal */}
      {showQuestion && currentQuestion && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl">
            <QuestionCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              timeLimit={30}
            />
          </div>
        </div>
      )}

      {/* Message Toast */}
      {showMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-700 rounded-2xl px-6 py-4 shadow-2xl z-40 animate-bounce-in">
          <p className="text-lg font-bold text-center">{message}</p>
        </div>
      )}
    </div>
  );
}
