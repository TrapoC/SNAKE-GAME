export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  gameOver: boolean;
  score: number;
  isPlaying: boolean;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';