import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { questionsU1 } from "@/data/QuestionsU1";
import { questionsU2 } from "@/data/QuestionsU2";
import type { Question } from "@/interfaces/Question.interface";
import { sounds } from "@/utils/sounds";
import type { GameState } from "@/hooks/useGameState";
import { ArrowLeft, Star, Zap, Trophy, RotateCcw, Loader2 } from "lucide-react";
import { evaluateFreeAnswerWithGemini } from "@/utils/api";
 
interface RushGameProps {
  gameState: GameState;
  onAddScore: (points: number) => void;
  onLoseLife: () => void;
  onEndGame: (result: "win" | "lose", score?: number) => void;
  onNavigate: (screen: GameState["currentScreen"]) => void;
}
 
export function RushGame({ gameState, onAddScore, onNavigate }: RushGameProps) {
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

  const [currentQuestion, setCurrentQuestion] = useState<Question>(() => {
    if (gameState.selectedUnit === 2) {
      return questionsU2[0];
    }
    return questionsU1[0];
  });
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [userTextAnswer, setUserTextAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [localScore, setLocalScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameActive, setGameActive] = useState(true);
  const [showFeedback, setShowFeedback] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState("");
  const [, setUsedQuestions] = useState<number[]>([]);
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
 
  // Get random unused question
  const selectUnusedQuestion = useCallback((currentUsed: number[]) => {
    let available = questionsPool.filter((q) => !currentUsed.includes(q.id));
    if (available.length === 0) {
      available = questionsPool;
      currentUsed = [];
    }
    const selected = available[Math.floor(Math.random() * available.length)];
    return { selected, updatedUsed: [...currentUsed, selected.id] };
  }, [questionsPool]);
 
  // Timer is disabled for study mode
 
  // Initialize first question
  useEffect(() => {
    const { selected, updatedUsed } = selectUnusedQuestion([]);
    setCurrentQuestion(selected);
    setUsedQuestions(updatedUsed);
  }, [selectUnusedQuestion]);

  const handleToggleAnswer = (label: string) => {
    if (submitted || !gameActive) return;

    if (currentQuestion.type === "single") {
      setSelectedAnswers([label]);
    } else {
      setSelectedAnswers((prev) =>
        prev.includes(label)
          ? prev.filter((a) => a !== label)
          : [...prev, label],
      );
    }
  };

  const handleFreeResponseSubmit = async () => {
    if (submitted || loading || !gameActive) return;
    setLoading(true);
    setAiFeedback("");
    try {
      const result = await evaluateFreeAnswerWithGemini(
        currentQuestion.question,
        currentQuestion.correctAnswer,
        userTextAnswer,
      );

      const correct = result.isValid;
      setIsCorrect(correct);
      setAiFeedback(result.feedback);
      setSubmitted(true);
      setQuestionCount((prev) => prev + 1);

      if (correct) {
        sounds.correct();
        setCorrectCount((prev) => prev + 1);
        const newStreak = streak + 1;
        setStreak(newStreak);
        const basePoints =
          currentQuestion.difficulty === "easy"
            ? 20
            : currentQuestion.difficulty === "medium"
              ? 35
              : 55;
        const totalPoints =
          basePoints + (newStreak >= 3 ? Math.floor(basePoints * 0.3) : 0);
        setLocalScore((prev) => prev + totalPoints);
        onAddScore(totalPoints);
      } else {
        sounds.wrong();
        setStreak(0);
      }

      setShowFeedback(true);
    } catch (error) {
      console.error("Error al calificar la respuesta con IA:", error);
      alert(
        error instanceof Error ? error.message : "Error al evaluar con Gemini.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (submitted || !gameActive || selectedAnswers.length === 0) return;
 
    const correctAnswers = currentQuestion.correctAnswer.split(",").map((ans) => ans.trim());
    const correct =
      currentQuestion.type === "single"
        ? selectedAnswers[0] === currentQuestion.correctAnswer
        : selectedAnswers.length === correctAnswers.length &&
          selectedAnswers.every((a) => correctAnswers.includes(a));
 
    setIsCorrect(correct);
    setSubmitted(true);
    setQuestionCount((prev) => prev + 1);

    if (correct) {
      sounds.correct();
      const newStreak = streak + 1;
      setStreak(newStreak);

      const basePoints =
        currentQuestion.difficulty === "easy"
          ? 20
          : currentQuestion.difficulty === "medium"
            ? 35
            : 55;
      const streakBonus = newStreak >= 3 ? Math.floor(basePoints * 0.3) : 0;
      const totalPoints = basePoints + streakBonus;

      setLocalScore((prev) => prev + totalPoints);
      onAddScore(totalPoints);
      setCorrectCount((prev) => prev + 1);
    } else {
      sounds.wrong();
      setStreak(0);
    }

    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setUsedQuestions((prev) => {
      const { selected, updatedUsed } = selectUnusedQuestion(prev);
      setCurrentQuestion(selected);
      return updatedUsed;
    });
    setSelectedAnswers([]);
    setUserTextAnswer("");
    setSubmitted(false);
    setIsCorrect(null);
    setAiFeedback("");
    setShowFeedback(false);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const resetGame = () => {
    sounds.click();
    setLocalScore(0);
    setQuestionCount(0);
    setCorrectCount(0);
    setStreak(0);
    setGameActive(true);
    setSelectedAnswers([]);
    setUserTextAnswer("");
    setSubmitted(false);
    setIsCorrect(null);
    setAiFeedback("");
    setShowFeedback(false);
    const { selected, updatedUsed } = selectUnusedQuestion([]);
    setCurrentQuestion(selected);
    setUsedQuestions(updatedUsed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-white p-4">
      {/* HUD */}
      <div className="max-w-2xl mx-auto mb-4">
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
              <Trophy size={16} className="text-purple-400" />
              <span className="font-bold">
                {correctCount}/{questionCount}
              </span>
            </div>
          </div>

          <button
            onClick={resetGame}
            className="p-2 bg-gray-800 rounded-xl hover:bg-gray-700 transition"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {/* Streak */}
        {streak >= 2 && (
          <div className="text-center mb-2">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${
                streak >= 5
                  ? "bg-purple-600 text-white"
                  : streak >= 3
                    ? "bg-orange-600 text-white"
                    : "bg-blue-600 text-white"
              }`}
            >
              <Zap size={14} /> Racha x{streak} (+
              {Math.floor(streak * 0.3 * 100)}% bonus)
            </span>
          </div>
        )}

        {/* Quick Instructions */}
        <p className="text-center text-gray-400 text-sm mb-4">
          Modo Estudio: Practica respondiendo preguntas a tu propio ritmo
        </p>
      </div>

      {/* Question */}
      <div className="max-w-2xl mx-auto">
        <div className="question-card">
          {/* Question Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  currentQuestion?.difficulty === "easy"
                    ? "bg-green-900 text-green-300"
                    : currentQuestion?.difficulty === "medium"
                      ? "bg-yellow-900 text-yellow-300"
                      : "bg-red-900 text-red-300"
                }`}
              >
                {currentQuestion?.difficulty === "easy"
                  ? "Fácil"
                  : currentQuestion?.difficulty === "medium"
                    ? "Medio"
                    : "Difícil"}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-900 text-blue-300">
                {currentQuestion?.type === "single"
                  ? "Única"
                  : currentQuestion?.type === "multiple"
                    ? "Múltiple"
                    : "Respuesta Libre"}
              </span>
            </div>
            <span className="text-xs text-gray-500">#{questionCount + 1}</span>
          </div>

          {/* Question Text */}
          <h3 className="text-lg font-semibold text-white mb-6 leading-relaxed">
            {currentQuestion?.question}
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Tema: {currentQuestion?.topic} | Unidad {currentQuestion?.unit}
          </p>

          {/* Options (Only for single/multiple choice) */}
          {currentQuestion?.type !== "free" && (
            <div className="space-y-2">
              {currentQuestion?.options.map((option) => {
                const isSelected = selectedAnswers.includes(option.label);
                const correctAnswersList = currentQuestion.correctAnswer.split(",").map((ans) => ans.trim());
                const isCorrectAnswer = correctAnswersList.includes(option.label);

                let optionClass = "";
                if (submitted) {
                  if (isCorrectAnswer) {
                    optionClass = "selected-correct";
                  } else if (isSelected && !isCorrectAnswer) {
                    optionClass = "selected-wrong";
                  } else {
                    optionClass = "disabled";
                  }
                } else if (isSelected) {
                  optionClass = "border-blue-400 bg-blue-900/30";
                }

                return (
                  <button
                    key={option.label}
                    onClick={() => handleToggleAnswer(option.label)}
                    className={`answer-option w-full flex items-center gap-3 py-3 px-4 ${optionClass}`}
                    disabled={submitted}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        submitted && isCorrectAnswer
                          ? "bg-green-600 text-white"
                          : submitted && isSelected && !isCorrectAnswer
                            ? "bg-red-600 text-white"
                            : isSelected
                              ? "bg-blue-600 text-white"
                              : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="text-gray-200 text-sm text-left">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Free Text Input (Only for free response) */}
          {currentQuestion?.type === "free" && (
            <div className="space-y-4">
              <textarea
                placeholder="Escribe tu argumento aquí con tus propias palabras..."
                className="w-full h-32 p-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:outline-none focus:border-blue-500 resize-none text-sm"
                value={userTextAnswer}
                onChange={(e) => setUserTextAnswer(e.target.value)}
                disabled={submitted || loading}
              />
              {!submitted && (
                <button
                  onClick={handleFreeResponseSubmit}
                  disabled={userTextAnswer.trim().length < 5 || loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Evaluando con Gemini IA...
                    </>
                  ) : (
                    "Enviar Respuesta Libre"
                  )}
                </button>
              )}
            </div>
          )}

          {/* Submit Button (Only for multiple/single choice) */}
          {currentQuestion?.type !== "free" &&
            !submitted &&
            selectedAnswers.length > 0 && (
              <button
                onClick={handleSubmit}
                className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold transition-all transform hover:scale-[1.02]"
              >
                {currentQuestion?.type === "multiple"
                  ? `Confirmar (${selectedAnswers.length} seleccionadas)`
                  : "Confirmar Respuesta"}
              </button>
            )}

          {/* Feedback */}
          {showFeedback && isCorrect !== null && (
            <div
              className={`mt-4 p-4 rounded-xl animate-bounce-in ${
                isCorrect
                  ? "bg-green-900/50 border border-green-700"
                  : "bg-red-900/50 border border-red-700"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <span className="text-2xl">✅</span>
                    <span className="text-green-300 font-bold text-lg">
                      ¡Correcto!
                    </span>
                    <span className="text-green-400 text-sm ml-auto">
                      +
                      {currentQuestion?.difficulty === "easy"
                        ? 20
                        : currentQuestion?.difficulty === "medium"
                          ? 35
                          : 55}{" "}
                      pts
                      {streak >= 3 && (
                        <span className="text-purple-300 ml-1">
                          (racha x{streak})
                        </span>
                      )}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl">❌</span>
                    <span className="text-red-300 font-bold text-lg">
                      Incorrecto
                    </span>
                  </>
                )}
              </div>
              {aiFeedback && (
                <div className="mb-3 p-3 rounded-lg bg-gray-900/40 border border-gray-800 text-left">
                  <span className="text-xs font-semibold text-blue-400 block mb-1">
                    Feedback de Gemini IA:
                  </span>
                  <p className="text-sm text-white italic">{aiFeedback}</p>
                </div>
              )}
              <div className="text-left">
                <span className="text-xs font-semibold text-gray-400 block mb-1">
                  Respuesta Esperada / Justificación:
                </span>
                <p className="text-sm text-gray-300">
                  {currentQuestion?.justification}
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Presiona "Siguiente Pregunta" para continuar.
              </p>
            </div>
          )}

          {/* Next Question Button */}
          {submitted && (
            <button
              onClick={nextQuestion}
              className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold transition-all transform hover:scale-[1.02]"
            >
              Siguiente Pregunta
            </button>
          )}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-2xl mx-auto mt-6 flex items-center justify-center gap-6 text-sm">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">
            {questionCount}
          </div>
          <div className="text-gray-500">Preguntas</div>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">
            {correctCount}
          </div>
          <div className="text-gray-500">Correctas</div>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">
            {streak > 1 ? `x${streak}` : "-"}
          </div>
          <div className="text-gray-500">Racha</div>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {Math.round(
              correctCount > 0 ? (correctCount / questionCount) * 100 : 0,
            )}
            %
          </div>
          <div className="text-gray-500">Precisión</div>
        </div>
      </div>
    </div>
  );
}
