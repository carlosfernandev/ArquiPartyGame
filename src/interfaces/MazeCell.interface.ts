// Maze level data
export interface MazeCell {
  row: number;
  col: number;
  walls: { top: boolean; right: boolean; bottom: boolean; left: boolean };
  visited: boolean;
  hasQuestion: boolean;
  topic: string;
  emoji: string;
}
