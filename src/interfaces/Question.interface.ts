export interface Question {
  id: number;
  unit: number;
  question: string;
  options: { label: string; text: string }[];
  correctAnswer: string;
  justification: string;
  type: "single" | "multiple" | "free";
  difficulty: "easy" | "medium" | "hard";
  topic: string;
}
