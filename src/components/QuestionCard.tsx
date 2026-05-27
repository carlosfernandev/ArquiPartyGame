import { useState, useEffect } from "react";
import type { Question } from "@/interfaces/Question.interface";
import { sounds } from "@/utils/sounds";
import { Timer, CheckCircle, XCircle, HelpCircle, Loader2 } from "lucide-react";
import { evaluateFreeAnswerWithGemini } from "@/utils/api";

interface QuestionCardProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  timeLimit?: number;
  showResult?: boolean;
}

export function QuestionCard({
  question,
  onAnswer,
  timeLimit = 30,
  showResult = true,
}: QuestionCardProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [userTextAnswer, setUserTextAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState("");

  const handleFreeResponseSubmit = async () => {
    if (submitted || loading) return;
    setLoading(true);
    setAiFeedback("");
    try {
      const result = await evaluateFreeAnswerWithGemini(
        question.question,
        question.correctAnswer,
        userTextAnswer,
      );

      const correct = result.isValid;
      setIsCorrect(correct);
      setAiFeedback(result.feedback);
      setSubmitted(true);

      if (correct) {
        sounds.correct();
      } else {
        sounds.wrong();
      }

      if (showResult) {
        setTimeout(() => {
          onAnswer(correct);
          setUserTextAnswer("");
          setSubmitted(false);
          setIsCorrect(null);
          setAiFeedback("");
          setTimeLeft(timeLimit);
        }, 5000); // 5 segundos para permitir leer la retroalimentación de la IA
      } else {
        onAnswer(correct);
      }
    } catch (error) {
      console.error("Error al calificar la respuesta con IA:", error);
      alert(
        error instanceof Error ? error.message : "Error al evaluar con Gemini.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (submitted || loading) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true);
          return 0;
        }
        if (prev <= 5) {
          sounds.timer();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted, loading]);

  const handleToggleAnswer = (label: string) => {
    if (submitted) return;

    if (question.type === "single") {
      setSelectedAnswers([label]);
    } else {
      setSelectedAnswers((prev) =>
        prev.includes(label)
          ? prev.filter((a) => a !== label)
          : [...prev, label],
      );
    }
  };

  const handleSubmit = (timeout = false) => {
    if (submitted && !timeout) return;
 
    const correctAnswers = question.correctAnswer.split(",").map((ans) => ans.trim());
    const correct =
      question.type === "single"
        ? selectedAnswers[0] === question.correctAnswer
        : selectedAnswers.length === correctAnswers.length &&
          selectedAnswers.every((a) => correctAnswers.includes(a));
 
    setIsCorrect(correct);
    setSubmitted(true);
 
    if (correct) {
      sounds.correct();
    } else {
      sounds.wrong();
    }

    if (showResult) {
      setTimeout(() => {
        onAnswer(correct);
        setSelectedAnswers([]);
        setSubmitted(false);
        setIsCorrect(null);
        setTimeLeft(timeLimit);
      }, 2000);
    } else {
      onAnswer(correct);
    }
  };

  const timerPercent = (timeLeft / timeLimit) * 100;
  const timerClass =
    timerPercent > 50 ? "high" : timerPercent > 25 ? "medium" : "low";

  return (
    <div className="question-card animate-bounce-in max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              question.difficulty === "easy"
                ? "bg-green-900 text-green-300"
                : question.difficulty === "medium"
                  ? "bg-yellow-900 text-yellow-300"
                  : "bg-red-900 text-red-300"
            }`}
          >
            {question.difficulty === "easy"
              ? "Fácil"
              : question.difficulty === "medium"
                ? "Medio"
                : "Difícil"}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-900 text-blue-300">
            {question.type === "single"
              ? "Opción Única"
              : question.type === "multiple"
                ? "Opción Múltiple"
                : "Respuesta Libre"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Timer
            size={16}
            className={
              timerPercent <= 10 ? "animate-timer-pulse text-red-400" : ""
            }
          />
          <span className={timerPercent <= 10 ? "text-red-400 font-bold" : ""}>
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="timer-bar-container mb-4">
        <div
          className={`timer-bar ${timerClass}`}
          style={{ width: `${timerPercent}%` }}
        />
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="flex items-start gap-3">
          <HelpCircle className="text-blue-400 mt-1 flex-shrink-0" size={22} />
          <h3 className="text-lg font-semibold text-white leading-relaxed">
            {question.question}
          </h3>
        </div>
        <p className="text-xs text-gray-500 mt-1 ml-9">
          Tema: {question.topic} | Unidad {question.unit}
        </p>
      </div>

      {/* Options */}
      {question.type !== "free" && (
        <div className="space-y-3 mb-4">
          {question.options.map((option) => {
            const isSelected = selectedAnswers.includes(option.label);
            const correctAnswersList = question.correctAnswer.split(",").map((ans) => ans.trim());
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
                className={`answer-option w-full flex items-center gap-3 ${optionClass}`}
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
                  {submitted && isCorrectAnswer ? (
                    <CheckCircle size={16} />
                  ) : submitted && isSelected && !isCorrectAnswer ? (
                    <XCircle size={16} />
                  ) : (
                    option.label
                  )}
                </span>
                <span className="text-gray-200 text-sm">{option.text}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Free Text Input */}
      {question.type === "free" && (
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
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold transition-all flex items-center justify-center gap-2"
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

      {/* Submit Button (only for multiple choice) */}
      {question.type === "multiple" && !submitted && (
        <button
          onClick={() => handleSubmit()}
          disabled={selectedAnswers.length === 0}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold transition-all"
        >
          Confirmar Respuesta ({selectedAnswers.length} seleccionadas)
        </button>
      )}

      {/* Single choice auto-submit */}
      {question.type === "single" &&
        selectedAnswers.length > 0 &&
        !submitted && (
          <button
            onClick={() => handleSubmit()}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all"
          >
            Confirmar Respuesta
          </button>
        )}

      {/* Result feedback */}
      {submitted && isCorrect !== null && (
        <div
          className={`mt-4 p-4 rounded-xl ${isCorrect ? "bg-green-900/50 border border-green-700" : "bg-red-900/50 border border-red-700"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <>
                <CheckCircle className="text-green-400" size={20} />{" "}
                <span className="text-green-300 font-bold">¡Correcto!</span>
              </>
            ) : (
              <>
                <XCircle className="text-red-400" size={20} />{" "}
                <span className="text-red-300 font-bold">Incorrecto</span>
              </>
            )}
          </div>
          {aiFeedback && (
            <div className="mb-3 p-3 rounded-lg bg-gray-900/40 border border-gray-800">
              <span className="text-xs font-semibold text-blue-400 block mb-1">
                Feedback de Gemini IA:
              </span>
              <p className="text-sm text-white italic">{aiFeedback}</p>
            </div>
          )}
          <span className="text-xs font-semibold text-gray-400 block mb-1">
            Respuesta Esperada:
          </span>
          <p className="text-sm text-gray-300">{question.justification}</p>
        </div>
      )}
    </div>
  );
}
