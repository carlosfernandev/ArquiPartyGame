import { useState, useEffect } from "react";
import { gameModes } from "@/data/GameModesData";
import type { GameState } from "@/hooks/useGameState";
import { sounds } from "@/utils/sounds";
import {
  Play,
  Trophy,
  Settings,
  HelpCircle,
  ChevronRight,
  Star,
  Zap,
  User,
  RotateCcw,
  Volume2,
  VolumeX,
  BookOpen,
} from "lucide-react";

interface MainMenuProps {
  gameState: GameState;
  onStartGame: (
    gameId: string,
    unit: 1 | 2 | 'both',
    difficulty: 'easy' | 'medium' | 'hard' | 'all'
  ) => void;
  onSetPlayerName: (name: string) => void;
  onResetProgress: () => void;
}

export function MainMenu({
  gameState,
  onStartGame,
  onSetPlayerName,
  onResetProgress,
}: MainMenuProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showScores, setShowScores] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(gameState.playerName);
  const [selectedGameMode, setSelectedGameMode] = useState<string | null>(null);
  const [tempUnit, setTempUnit] = useState<1 | 2 | 'both'>('both');
  const [tempDifficulty, setTempDifficulty] = useState<'easy' | 'medium' | 'hard' | 'all'>('all');

  // Reset selections when opening config modal
  useEffect(() => {
    if (selectedGameMode) {
      setTempUnit('both');
      setTempDifficulty('all');
    }
  }, [selectedGameMode]);

  const handleNameSubmit = () => {
    if (nameInput.trim()) {
      onSetPlayerName(nameInput.trim());
    }
    setEditingName(false);
  };

  const totalScore = gameState.highScores.reduce((sum, s) => sum + s.score, 0);
  const bestScore =
    gameState.highScores.length > 0
      ? Math.max(...gameState.highScores.map((s) => s.score))
      : 0;

  return (
    <div className="menu-bg min-h-screen text-white">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              sounds.click();
              setShowScores(true);
            }}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <Trophy size={18} />
          </button>
          <button
            onClick={() => {
              sounds.click();
              setShowSettings(true);
            }}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <Settings size={18} />
          </button>
          <button
            onClick={() => {
              sounds.click();
              setShowHelp(true);
            }}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <HelpCircle size={18} />
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 pb-8">
        {/* Title */}
        <div className="text-center mb-8 animate-float">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-5xl">🎮</span>
            <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ArquiParty
            </h1>
            <span className="text-5xl">🎓</span>
          </div>
          <p className="text-gray-400 text-lg">
            Aprende Arquitectura de Computadores jugando
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="stat-card">
            <Star className="mx-auto mb-1 text-yellow-400" size={20} />
            <div className="stat-value">{totalScore}</div>
            <div className="text-xs text-gray-400">Puntos Totales</div>
          </div>
          <div className="stat-card">
            <Zap className="mx-auto mb-1 text-blue-400" size={20} />
            <div className="stat-value">{bestScore}</div>
            <div className="text-xs text-gray-400">Mejor Puntuación</div>
          </div>
          <div className="stat-card">
            <Trophy className="mx-auto mb-1 text-purple-400" size={20} />
            <div className="stat-value">{gameState.highScores.length}</div>
            <div className="text-xs text-gray-400">Partidas</div>
          </div>
        </div>

        {/* Player Name */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <User size={18} className="text-gray-400" />
          {editingName ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
                className="px-3 py-1 rounded-lg bg-gray-800 border border-gray-600 text-white text-sm focus:outline-none focus:border-blue-500"
                autoFocus
                maxLength={20}
              />
              <button
                onClick={handleNameSubmit}
                className="px-3 py-1 bg-blue-600 rounded-lg text-sm hover:bg-blue-500"
              >
                OK
              </button>
            </div>
          ) : (
            <button
              onClick={() => setEditingName(true)}
              className="text-sm text-gray-400 hover:text-white transition flex items-center gap-1"
            >
              {gameState.playerName} <ChevronRight size={14} />
            </button>
          )}
        </div>

        {/* Game Modes */}
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Play size={22} className="text-blue-400" />
          Selecciona un Minijuego
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {gameModes.map((mode, index) => (
            <button
              key={mode.id}
              onClick={() => {
                sounds.click();
                setSelectedGameMode(mode.id);
              }}
              className="game-mode-card text-left animate-slide-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mode.color} flex items-center justify-center text-3xl flex-shrink-0`}
                >
                  {mode.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">{mode.name}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        mode.difficulty === "Fácil"
                          ? "bg-green-900 text-green-300"
                          : mode.difficulty === "Medio"
                            ? "bg-yellow-900 text-yellow-300"
                            : "bg-red-900 text-red-300"
                      }`}
                    >
                      {mode.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">
                    {mode.description}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <span className="px-2 py-0.5 rounded bg-gray-800">
                      {mode.controls}
                    </span>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-600 mt-2" />
              </div>
            </button>
          ))}
        </div>

        {/* Study Notes */}
        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-indigo-700 rounded-2xl p-6 text-center">
          <BookOpen className="mx-auto mb-2 text-indigo-400" size={32} />
          <h3 className="font-bold text-lg mb-1">Contenido del Curso</h3>
          <p className="text-sm text-gray-400 mb-3">
            Unidad 1: Fundamentos de Arquitectura (50 preguntas) | Unidad 2:
            CPU, Memoria y Buses (100 preguntas)
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <span className="px-3 py-1 rounded-full bg-blue-900/50 text-blue-300">
              50 Preguntas activas
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-900/50 text-purple-300">
              4 Minijuegos
            </span>
          </div>
        </div>
      </div>

      {/* Help Modal */}
      {showHelp && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <HelpCircle className="text-blue-400" /> Cómo Jugar
            </h2>

            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <h3 className="font-bold text-white mb-1">
                  🎲 Carrera del Saber
                </h3>
                <p>
                  Avanza por el tablero lanzando el dado. Cada casilla tiene una
                  pregunta. Responde correctamente para continuar. Las casillas
                  especiales te dan bonus o trampas.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">🌀 Laberinto CPU</h3>
                <p>
                  Navega el laberinto usando las flechas del teclado (↑↓←→). En
                  cada intersección encontrarás una pregunta. Responde bien para
                  abrir el camino.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">
                  🧩 Memory Arquitectura
                </h3>
                <p>
                  Haz clic en las cartas para voltearlas. Encuentra las parejas
                  de conceptos y sus definiciones. Menos movimientos = más
                  puntos.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">
                  ⏱️ Desafío Contrarreloj
                </h3>
                <p>
                  Responde tantas preguntas como puedas en 120 segundos. Cada
                  respuesta correcta suma puntos y añade tiempo bonus. ¡Rápido!
                </p>
              </div>

              <div className="bg-blue-900/30 border border-blue-700 rounded-xl p-4 mt-4">
                <h3 className="font-bold text-blue-300 mb-2">Controles</h3>
                <ul className="space-y-1 text-gray-400">
                  <li>
                    • <strong>Flechas del teclado</strong>: Navegación en
                    laberinto
                  </li>
                  <li>
                    • <strong>Click</strong>: Seleccionar opciones, voltear
                    cartas
                  </li>
                  <li>
                    • <strong>Enter/Click</strong>: Confirmar respuestas
                  </li>
                  <li>
                    • <strong>ESC</strong>: Volver al menú
                  </li>
                </ul>
              </div>
            </div>

            <button
              onClick={() => setShowHelp(false)}
              className="mt-6 w-full py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition"
            >
              ¡Entendido!
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Settings className="text-gray-400" /> Ajustes
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-800 rounded-xl">
                <div className="flex items-center gap-2">
                  {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  <span>Sonidos</span>
                </div>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`w-12 h-6 rounded-full transition ${soundEnabled ? "bg-blue-600" : "bg-gray-600"} relative`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition ${soundEnabled ? "left-6" : "left-0.5"}`}
                  />
                </button>
              </div>

              <div className="p-3 bg-gray-800 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center gap-2">
                    <User size={18} /> Nombre de jugador
                  </span>
                  <span className="text-gray-400">{gameState.playerName}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (
                    confirm(
                      "¿Estás seguro de que quieres borrar todo tu progreso?",
                    )
                  ) {
                    onResetProgress();
                    setShowSettings(false);
                  }
                }}
                className="w-full p-3 bg-red-900/50 border border-red-700 rounded-xl text-red-300 flex items-center justify-center gap-2 hover:bg-red-900 transition"
              >
                <RotateCcw size={18} /> Reiniciar Progreso
              </button>
            </div>

            <button
              onClick={() => setShowSettings(false)}
              className="mt-6 w-full py-3 bg-gray-700 rounded-xl font-bold hover:bg-gray-600 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Scores Modal */}
      {showScores && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowScores(false)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full max-h-[70vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Trophy className="text-yellow-400" /> Mejores Puntuaciones
            </h2>

            {gameState.highScores.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                Aún no hay puntuaciones. ¡Juega tu primera partida!
              </p>
            ) : (
              <div className="space-y-2">
                {gameState.highScores.slice(0, 10).map((score, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 rounded-xl ${
                      i === 0
                        ? "bg-yellow-900/30 border border-yellow-700"
                        : i === 1
                          ? "bg-gray-800 border border-gray-600"
                          : i === 2
                            ? "bg-orange-900/20 border border-orange-800"
                            : "bg-gray-800"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        i === 0
                          ? "bg-yellow-600 text-white"
                          : i === 1
                            ? "bg-gray-500 text-white"
                            : i === 2
                              ? "bg-orange-600 text-white"
                              : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <div className="font-medium">{score.player}</div>
                      <div className="text-xs text-gray-400 capitalize">
                        {score.game}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{score.score}</div>
                      <div className="text-xs text-gray-500">{score.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowScores(false)}
              className="mt-6 w-full py-3 bg-gray-700 rounded-xl font-bold hover:bg-gray-600 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
      {/* Game Config Modal */}
      {selectedGameMode && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedGameMode(null)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <span>⚙️</span> Configurar Partida
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Ajusta las opciones para jugar a{" "}
              <strong className="text-blue-400">
                {gameModes.find((m) => m.id === selectedGameMode)?.name}
              </strong>
            </p>

            <div className="space-y-6">
              {/* Unit Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Unidad de Estudio
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['both', 1, 2] as const).map((unitVal) => {
                    const isActive = tempUnit === unitVal;
                    const labelStr =
                      unitVal === 'both'
                        ? 'Ambas'
                        : `Unidad ${unitVal}`;
                    const descStr =
                      unitVal === 'both'
                        ? 'Todo el curso'
                        : unitVal === 1
                        ? 'Fundamentos'
                        : 'CPU / Memoria';

                    return (
                      <button
                        key={unitVal}
                        type="button"
                        onClick={() => {
                          sounds.click();
                          setTempUnit(unitVal);
                        }}
                        className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1 ${
                          isActive
                            ? 'bg-blue-600/30 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
                        }`}
                      >
                        <span className="font-bold text-sm">{labelStr}</span>
                        <span className="text-[10px] opacity-80">{descStr}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Difficulty Selection (only for non-memory games) */}
              {selectedGameMode !== 'memory' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Dificultad
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['all', 'easy', 'medium', 'hard'] as const).map((diffVal) => {
                      const isActive = tempDifficulty === diffVal;
                      const labelStr =
                        diffVal === 'all'
                          ? 'Todas'
                          : diffVal === 'easy'
                          ? 'Fácil'
                          : diffVal === 'medium'
                          ? 'Medio'
                          : 'Difícil';
                      
                      const colorClass =
                        diffVal === 'all'
                          ? 'hover:border-blue-400'
                          : diffVal === 'easy'
                          ? 'hover:border-green-400'
                          : diffVal === 'medium'
                          ? 'hover:border-yellow-400'
                          : 'hover:border-red-400';

                      const activeBg =
                        diffVal === 'all'
                          ? 'bg-blue-600/30 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                          : diffVal === 'easy'
                          ? 'bg-green-600/30 border-green-500 text-white shadow-lg shadow-green-500/10'
                          : diffVal === 'medium'
                          ? 'bg-yellow-600/30 border-yellow-500 text-white shadow-lg shadow-yellow-500/10'
                          : 'bg-red-600/30 border-red-500 text-white shadow-lg shadow-red-500/10';

                      return (
                        <button
                          key={diffVal}
                          type="button"
                          onClick={() => {
                            sounds.click();
                            setTempDifficulty(diffVal);
                          }}
                          className={`p-2.5 rounded-xl border text-center transition font-semibold text-xs ${
                            isActive
                              ? activeBg
                              : `bg-gray-800 border-gray-700 text-gray-400 ${colorClass}`
                          }`}
                        >
                          {labelStr}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Launch Button */}
            <button
              onClick={() => {
                sounds.click();
                onStartGame(selectedGameMode, tempUnit, tempDifficulty);
                setSelectedGameMode(null);
              }}
              className="mt-8 w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              <span>🚀</span> ¡Iniciar Partida!
            </button>

            <button
              onClick={() => setSelectedGameMode(null)}
              className="mt-3 w-full py-2 bg-gray-800 hover:bg-gray-750 text-gray-400 rounded-xl text-xs font-semibold transition"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
