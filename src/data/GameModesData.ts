export const gameModes = [
  {
    id: "board",
    name: "Carrera del Saber",
    description:
      "Avanza por el tablero respondiendo preguntas. ¡Llega a la meta primero!",
    emoji: "🎲",
    color: "from-blue-500 to-purple-600",
    controls: "Click + Teclado",
    difficulty: "Fácil",
  },
  {
    id: "maze",
    name: "Laberinto CPU",
    description:
      "Navega el laberinto con las flechas. ¡Responde correctamente para abrir puertas!",
    emoji: "🌀",
    color: "from-green-500 to-teal-600",
    controls: "Flechas del teclado",
    difficulty: "Medio",
  },
  {
    id: "memory",
    name: "Memory Arquitectura",
    description:
      "Empareja conceptos de arquitectura con sus definiciones. ¡Memoriza las cartas!",
    emoji: "🧩",
    color: "from-orange-500 to-red-600",
    controls: "Click del ratón",
    difficulty: "Fácil",
  },
  {
    id: "rush",
    name: "Modo Estudio",
    description:
      "Cuestionario libre sin límite de tiempo para estudiar todos los conceptos, incluyendo respuestas libres evaluadas por IA.",
    emoji: "📚",
    color: "from-red-500 to-pink-600",
    controls: "Click y Escritura",
    difficulty: "Libre",
  },
];
