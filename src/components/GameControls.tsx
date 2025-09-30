import React from 'react';
import { Play, RotateCcw, Pause } from 'lucide-react';

interface GameControlsProps {
  isPlaying: boolean;
  gameOver: boolean;
  onStart: () => void;
  onPause: () => void;
  onRestart: () => void;
}

const GameControls: React.FC<GameControlsProps> = ({
  isPlaying,
  gameOver,
  onStart,
  onPause,
  onRestart,
}) => {
  return (
    <div className="flex gap-3 mt-6">
      {!isPlaying && !gameOver && (
        <button
          onClick={onStart}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          <Play className="w-5 h-5" />
          Start Game
        </button>
      )}
      
      {isPlaying && !gameOver && (
        <button
          onClick={onPause}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          <Pause className="w-5 h-5" />
          Pause
        </button>
      )}
      
      <button
        onClick={onRestart}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
      >
        <RotateCcw className="w-5 h-5" />
        {gameOver ? 'Play Again' : 'Restart'}
      </button>
    </div>
  );
};

export default GameControls;