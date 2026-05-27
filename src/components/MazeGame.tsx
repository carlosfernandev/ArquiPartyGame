import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { questionsU1 } from "@/data/QuestionsU1";
import { questionsU2 } from "@/data/QuestionsU2";
import type { Question } from "@/interfaces/Question.interface";
import { QuestionCard } from "./QuestionCard";
import { sounds } from "@/utils/sounds";
import type { GameState } from "@/hooks/useGameState";
import { ArrowLeft, Heart, Star, Zap, RotateCcw } from "lucide-react";

interface MazeCell {
  row: number;
  col: number;
  walls: { top: boolean; right: boolean; bottom: boolean; left: boolean };
  visited: boolean;
  hasQuestion: boolean;
  questionSolved: boolean;
  emoji: string;
}

interface MazeGameProps {
  gameState: GameState;
  onAddScore: (points: number) => void;
  onLoseLife: () => void;
  onEndGame: (result: "win" | "lose", score?: number) => void;
  onNavigate: (screen: GameState["currentScreen"]) => void;
}

const MAZE_SIZE = 8;
const TOPICS = [
  { emoji: "🏗️", topic: "Arquitectura vs Organización" },
  { emoji: "🧠", topic: "CPU" },
  { emoji: "🔢", topic: "ALU" },
  { emoji: "📦", topic: "Registros" },
  { emoji: "💾", topic: "Caché" },
  { emoji: "📋", topic: "MMU" },
  { emoji: "⚡", topic: "TLB" },
  { emoji: "📄", topic: "Paginación" },
  { emoji: "🚌", topic: "Buses" },
  { emoji: "🧮", topic: "Von Neumann" },
  { emoji: "📡", topic: "Pipeline" },
  { emoji: "⚖️", topic: "RISC vs CISC" },
];

function generateMaze(size: number): {
  cells: MazeCell[][];
  playerStart: { row: number; col: number };
  goal: { row: number; col: number };
} {
  // Initialize cells
  const cells: MazeCell[][] = [];
  for (let r = 0; r < size; r++) {
    cells[r] = [];
    for (let c = 0; c < size; c++) {
      cells[r][c] = {
        row: r,
        col: c,
        walls: { top: true, right: true, bottom: true, left: true },
        visited: false,
        hasQuestion: false,
        questionSolved: false,
        emoji: "",
      };
    }
  }

  // Recursive Backtracker
  const stack: { row: number; col: number }[] = [];
  const start = { row: 0, col: 0 };
  cells[start.row][start.col].visited = true;
  stack.push(start);

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const neighbors: {
      row: number;
      col: number;
      dir: string;
      opposite: string;
    }[] = [];

    // Check neighbors
    if (current.row > 0 && !cells[current.row - 1][current.col].visited)
      neighbors.push({
        row: current.row - 1,
        col: current.col,
        dir: "top",
        opposite: "bottom",
      });
    if (current.col < size - 1 && !cells[current.row][current.col + 1].visited)
      neighbors.push({
        row: current.row,
        col: current.col + 1,
        dir: "right",
        opposite: "left",
      });
    if (current.row < size - 1 && !cells[current.row + 1][current.col].visited)
      neighbors.push({
        row: current.row + 1,
        col: current.col,
        dir: "bottom",
        opposite: "top",
      });
    if (current.col > 0 && !cells[current.row][current.col - 1].visited)
      neighbors.push({
        row: current.row,
        col: current.col - 1,
        dir: "left",
        opposite: "right",
      });

    if (neighbors.length > 0) {
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];

      // Remove walls
      cells[current.row][current.col].walls[
        next.dir as keyof (typeof cells)[0][0]["walls"]
      ] = false;
      cells[next.row][next.col].walls[
        next.opposite as keyof (typeof cells)[0][0]["walls"]
      ] = false;

      cells[next.row][next.col].visited = true;
      stack.push({ row: next.row, col: next.col });
    } else {
      stack.pop();
    }
  }

  // Add questions at intersections (cells with many open walls)
  const questionCells: { row: number; col: number }[] = [];
  for (let r = 1; r < size - 1; r++) {
    for (let c = 1; c < size - 1; c++) {
      const openWalls = Object.values(cells[r][c].walls).filter(
        (w) => !w,
      ).length;
      if (openWalls >= 3) {
        questionCells.push({ row: r, col: c });
      }
    }
  }

  // Shuffle and pick random question cells
  const shuffled = questionCells.sort(() => Math.random() - 0.5).slice(0, 8);
  shuffled.forEach((cell, i) => {
    cells[cell.row][cell.col].hasQuestion = true;
    cells[cell.row][cell.col].emoji = TOPICS[i % TOPICS.length].emoji;
  });

  // Goal is bottom-right
  const goal = { row: size - 1, col: size - 1 };

  // Reset visited for gameplay
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      cells[r][c].visited = false;
    }
  }
  cells[0][0].visited = true;

  return { cells, playerStart: start, goal };
}

export function MazeGame({
  gameState,
  onAddScore,
  onLoseLife,
  onEndGame,
  onNavigate,
}: MazeGameProps) {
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

  const [mazeData, setMazeData] = useState(() => generateMaze(MAZE_SIZE));
  const [playerPos, setPlayerPos] = useState({ row: 0, col: 0 });
  const [showQuestion, setShowQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [localScore, setLocalScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const mazeRef = useRef<HTMLDivElement>(null);
  const [usedQuestions, setUsedQuestions] = useState<number[]>([]);

  const selectUnusedQuestion = useCallback(
    (topic?: string) => {
      let pool = topic
        ? questionsPool.filter((q) => q.topic === topic)
        : questionsPool;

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

  const handleMove = useCallback(
    (direction: string) => {
      if (showQuestion) return;

      const cell = mazeData.cells[playerPos.row][playerPos.col];

      // Check wall
      const wallKey = direction as keyof typeof cell.walls;
      if (cell.walls[wallKey]) {
        sounds.wrong();
        setMessage("🧱 ¡Pared! No puedes pasar");
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 1000);
        return;
      }

      // Calculate new position
      let newRow = playerPos.row;
      let newCol = playerPos.col;

      switch (direction) {
        case "top":
          newRow--;
          break;
        case "bottom":
          newRow++;
          break;
        case "left":
          newCol--;
          break;
        case "right":
          newCol++;
          break;
      }

      // Check bounds
      if (
        newRow < 0 ||
        newRow >= MAZE_SIZE ||
        newCol < 0 ||
        newCol >= MAZE_SIZE
      )
        return;

      sounds.move();
      setPlayerPos({ row: newRow, col: newCol });
      setMoves((prev) => prev + 1);

      // Mark visited
      const newCells = [...mazeData.cells];
      newCells[newRow] = [...newCells[newRow]];
      newCells[newRow][newCol] = { ...newCells[newRow][newCol], visited: true };
      setMazeData((prev) => ({ ...prev, cells: newCells }));

      // Check if goal reached
      if (newRow === mazeData.goal.row && newCol === mazeData.goal.col) {
        sounds.win();
        const timeBonus = Math.max(0, 500 - moves * 5);
        const finalScore = localScore + 200 + timeBonus;
        setMessage(`🎉 ¡Laberinto completado! +${200 + timeBonus} puntos`);
        setShowMessage(true);
        setTimeout(() => {
          onEndGame("win", finalScore);
        }, 2500);
        return;
      }

      // Check if question cell
      const targetCell = mazeData.cells[newRow][newCol];
      if (targetCell.hasQuestion && !targetCell.questionSolved) {
        // Find question by topic
        const topicData = TOPICS.find((t) => t.emoji === targetCell.emoji);
        const question = selectUnusedQuestion(topicData?.topic);

        if (question) {
          setCurrentQuestion(question);
          setShowQuestion(true);
        }
      }
    },
    [
      playerPos,
      mazeData,
      showQuestion,
      localScore,
      moves,
      selectUnusedQuestion,
    ],
  );

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          handleMove("top");
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          handleMove("bottom");
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          handleMove("left");
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          handleMove("right");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleMove]);

  // Focus maze on mount
  useEffect(() => {
    mazeRef.current?.focus();
  }, []);

  const handleAnswer = (correct: boolean) => {
    setShowQuestion(false);

    if (correct) {
      const points = 40;
      setLocalScore((prev) => prev + points);
      onAddScore(points);
      sounds.correct();
      setMessage(`✅ ¡Correcto! +${points} puntos`);

      // Mark question as solved
      const newCells = [...mazeData.cells];
      newCells[playerPos.row] = [...newCells[playerPos.row]];
      newCells[playerPos.row][playerPos.col] = {
        ...newCells[playerPos.row][playerPos.col],
        questionSolved: true,
      };
      setMazeData((prev) => ({ ...prev, cells: newCells }));
    } else {
      onLoseLife();
      sounds.wrong();
      setMessage("❌ Incorrecto... Una vida menos");
    }

    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  const resetMaze = () => {
    sounds.click();
    const newMaze = generateMaze(MAZE_SIZE);
    setMazeData(newMaze);
    setPlayerPos({ row: 0, col: 0 });
    setLocalScore(0);
    setMoves(0);
    setShowQuestion(false);
    setCurrentQuestion(null);
    setUsedQuestions([]);
  };

  // Check lives
  useEffect(() => {
    if (gameState.lives <= 0) {
      onEndGame("lose", localScore);
    }
  }, [gameState.lives]);

  const cell = mazeData.cells[playerPos.row][playerPos.col];
  const wallTop = cell?.walls.top ?? false;
  const wallBottom = cell?.walls.bottom ?? false;
  const wallLeft = cell?.walls.left ?? false;
  const wallRight = cell?.walls.right ?? false;

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white p-4"
      ref={mazeRef}
      tabIndex={0}
    >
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
              <Heart size={16} className="text-red-500" />
              <span className="font-bold">{gameState.lives}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400" />
              <span className="font-bold">{localScore}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-gray-400">Mov:</span>
              <span className="font-bold">{moves}</span>
            </div>
          </div>

          <button
            onClick={resetMaze}
            className="p-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
            title="Nuevo laberinto"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        <p className="text-center text-gray-400 text-sm mb-4">
          Usa las flechas del teclado (↑↓←→) o WASD para moverte
        </p>
      </div>

      {/* Maze */}
      <div className="max-w-md mx-auto mb-4">
        <div
          className="grid gap-0.5 bg-gray-800 p-2 rounded-xl"
          style={{ gridTemplateColumns: `repeat(${MAZE_SIZE}, 1fr)` }}
        >
          {mazeData.cells.flat().map((cell, index) => {
            const isPlayer =
              playerPos.row === cell.row && playerPos.col === cell.col;
            const isGoal =
              mazeData.goal.row === cell.row && mazeData.goal.col === cell.col;

            return (
              <div
                key={index}
                className={`aspect-square rounded-md flex items-center justify-center text-lg relative transition-all ${
                  isPlayer
                    ? "bg-emerald-600 shadow-lg shadow-emerald-500/50 z-10"
                    : isGoal
                      ? "bg-amber-600 animate-pulse-glow"
                      : cell.hasQuestion && !cell.questionSolved
                        ? "bg-blue-800"
                        : cell.hasQuestion && cell.questionSolved
                          ? "bg-emerald-900/50"
                          : cell.visited
                            ? "bg-gray-700"
                            : "bg-gray-800"
                }`}
                style={{
                  borderTop: cell.walls.top
                    ? "2px solid #6b7280"
                    : "2px solid transparent",
                  borderRight: cell.walls.right
                    ? "2px solid #6b7280"
                    : "2px solid transparent",
                  borderBottom: cell.walls.bottom
                    ? "2px solid #6b7280"
                    : "2px solid transparent",
                  borderLeft: cell.walls.left
                    ? "2px solid #6b7280"
                    : "2px solid transparent",
                }}
              >
                {isPlayer && <span className="text-xl animate-bounce">🎮</span>}
                {isGoal && !isPlayer && <span className="text-xl">🏆</span>}
                {cell.hasQuestion && !cell.questionSolved && !isPlayer && (
                  <span className="text-sm">❓</span>
                )}
                {cell.hasQuestion && cell.questionSolved && (
                  <span className="text-sm">✅</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Directional hints */}
      <div className="max-w-xs mx-auto mb-4">
        <div className="grid grid-cols-3 gap-1 w-32 mx-auto">
          <div />
          <button
            onClick={() => handleMove("top")}
            className={`aspect-square rounded-lg flex items-center justify-center text-lg ${
              wallTop
                ? "bg-red-900/50 text-red-400"
                : "bg-gray-800 hover:bg-gray-700 text-green-400"
            }`}
          >
            ↑
          </button>
          <div />
          <button
            onClick={() => handleMove("left")}
            className={`aspect-square rounded-lg flex items-center justify-center text-lg ${
              wallLeft
                ? "bg-red-900/50 text-red-400"
                : "bg-gray-800 hover:bg-gray-700 text-green-400"
            }`}
          >
            ←
          </button>
          <div className="aspect-square rounded-lg bg-gray-800 flex items-center justify-center">
            <Zap size={16} className="text-yellow-400" />
          </div>
          <button
            onClick={() => handleMove("right")}
            className={`aspect-square rounded-lg flex items-center justify-center text-lg ${
              wallRight
                ? "bg-red-900/50 text-red-400"
                : "bg-gray-800 hover:bg-gray-700 text-green-400"
            }`}
          >
            →
          </button>
          <div />
          <button
            onClick={() => handleMove("bottom")}
            className={`aspect-square rounded-lg flex items-center justify-center text-lg ${
              wallBottom
                ? "bg-red-900/50 text-red-400"
                : "bg-gray-800 hover:bg-gray-700 text-green-400"
            }`}
          >
            ↓
          </button>
          <div />
        </div>
        <p className="text-center text-xs text-gray-500 mt-2">
          Verde = Camino libre | Rojo = Pared
        </p>
      </div>

      {/* Question Modal */}
      {showQuestion && currentQuestion && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl">
            <QuestionCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              timeLimit={25}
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
