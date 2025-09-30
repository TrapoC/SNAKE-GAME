import React from 'react';
import { Position } from '../types/game';
import { BOARD_SIZE } from '../utils/gameLogic';

interface GameBoardProps {
  snake: Position[];
  food: Position;
}

const GameBoard: React.FC<GameBoardProps> = ({ snake, food }) => {
  const renderCell = (x: number, y: number) => {
    const isSnakeHead = snake[0]?.x === x && snake[0]?.y === y;
    const isSnakeBody = snake.slice(1).some(segment => segment.x === x && segment.y === y);
    const isFood = food.x === x && food.y === y;
    
    let cellClass = 'w-5 h-5 border border-gray-800/20 transition-all duration-75';
    
    if (isSnakeHead) {
      cellClass += ' bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30 rounded-sm';
    } else if (isSnakeBody) {
      cellClass += ' bg-gradient-to-br from-emerald-300 to-emerald-500 shadow-md shadow-emerald-500/20 rounded-sm';
    } else if (isFood) {
      cellClass += ' bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/40 rounded-full animate-pulse';
    } else {
      cellClass += ' bg-gray-100/50';
    }
    
    return (
      <div
        key={`${x}-${y}`}
        className={cellClass}
      />
    );
  };

  return (
    <div className="inline-block p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20">
      <div 
        className="grid gap-0.5 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl"
        style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}
      >
        {Array.from({ length: BOARD_SIZE }, (_, y) =>
          Array.from({ length: BOARD_SIZE }, (_, x) => renderCell(x, y))
        )}
      </div>
    </div>
  );
};

export default GameBoard;