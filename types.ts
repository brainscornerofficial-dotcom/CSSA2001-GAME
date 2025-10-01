export interface Puzzle {
  grid: string[][];
  words: string[];
}

export type Position = {
  row: number;
  col: number;
};
