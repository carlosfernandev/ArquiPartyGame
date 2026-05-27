import { GoogleGenerativeAI } from "@google/generative-ai";

// Función para obtener la API Key de Gemini desde variables de entorno de Vite, localStorage o fallback
const getApiKey = (): string => {
  return (
    (import.meta.env.VITE_GEMINI_API_KEY as string) ||
    localStorage.getItem("GEMINI_API_KEY") ||
    "AIzaSyDc5xI4QpDjwiqqtHIP7tfBAfWC4YjvrSk"
  );
};

export interface EvaluationResult {
  isValid: boolean;
  score: number;
  feedback: string;
}

/**
 * Evalúa semánticamente la respuesta de un usuario para una pregunta de respuesta libre usando la API de Gemini.
 *
 * @param question La pregunta formulada.
 * @param referenceAnswer La respuesta correcta/modelo de referencia.
 * @param userAnswer La respuesta escrita por el usuario.
 * @returns Promesa con el resultado de la evaluación estructurado (validez, puntaje y feedback).
 */
export async function evaluateFreeAnswerWithGemini(
  question: string,
  referenceAnswer: string,
  userAnswer: string,
): Promise<EvaluationResult> {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error(
      "No se encontró la API Key de Gemini. Por favor, asegúrate de configurar VITE_GEMINI_API_KEY en tu archivo .env o guardar tu API Key en localStorage como GEMINI_API_KEY.",
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    // Usamos el modelo optimizado para velocidad, bajo costo y estructuración
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `
      Actúa como un profesor evaluando una pregunta de examen de Arquitectura y Organización de Computadores.
      
      Pregunta formulada: "${question}"
      Respuesta Correcta de Referencia (Ideal): "${referenceAnswer}"
      Respuesta escrita por el Alumno: "${userAnswer}"
      
      Analiza si la respuesta del alumno demuestra que comprende el concepto clave de la pregunta y si es semánticamente equivalente o correcta en relación a la respuesta de referencia.
      - Sé razonable y flexible: Tolera faltas de ortografía menores y el uso de sinónimos técnicos o diferentes maneras de estructurar la idea.
      - Si la respuesta del usuario es incompleta pero correcta en lo que dice, dale una calificación parcial y explícale qué le faltó en el feedback.
      - Si no tiene relación o es completamente incorrecta, califica acorde (score bajo, isValid = false).
      
      Responde estrictamente en formato JSON plano sin bloques de código Markdown (\`\`\`json) alrededor ni textos adicionales, usando la siguiente estructura exacta:
      {
        "isValid": true o false,
        "score": número del 0 al 100 indicando el nivel de acierto,
        "feedback": "Explicación breve y amigable al alumno en español sobre por qué es correcta, parcial o incorrecta, y qué le faltó si aplica."
      }
    `;

    const result = await model.generateContent(prompt);
    const textResponse = result.response.text().trim();

    // Limpieza de posibles bloques markdown que el modelo pudiera retornar por error
    const jsonString = textResponse
      .replace(/^```json\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const parsed = JSON.parse(jsonString) as Partial<EvaluationResult>;

    return {
      isValid:
        typeof parsed.isValid === "boolean"
          ? parsed.isValid
          : Number(parsed.score) >= 60,
      score: typeof parsed.score === "number" ? parsed.score : 0,
      feedback:
        parsed.feedback ||
        (parsed.isValid ? "Respuesta correcta." : "Respuesta incorrecta."),
    };
  } catch (error) {
    console.error("Error en evaluateFreeAnswerWithGemini:", error);
    throw new Error(
      error instanceof Error
        ? `Error al evaluar con Gemini: ${error.message}`
        : "Error inesperado al conectar con el servicio de IA de Gemini.",
    );
  }
}
