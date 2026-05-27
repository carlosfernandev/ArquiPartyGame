// Board game spaces data
export interface BoardSpace {
  id: number;
  type: "normal" | "trap" | "bonus" | "challenge" | "start" | "finish";
  label: string;
  emoji: string;
  topic: string;
}
