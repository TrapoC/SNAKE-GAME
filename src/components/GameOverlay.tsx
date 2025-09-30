import React from 'react';
import { Skull, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface GameOverlayProps {
  isPlaying: boolean;
  gameOver: boolean;
  score: number;
  isNewHighScore: boolean;
}

const GameOverlay: React.FC<GameOverlayProps> = ({ 
  isPlaying, 
  gameOver, 
  score, 
  isNewHighScore 
}) => {
  if (isPlaying) return null;

  return (
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-white/20 text-center max-w-md">
        {gameOver ? (
          <>
            <div className="flex justify-center mb-4">
              <Skull className="w-16 h-16 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Game Over!</h2>
            <p className="text-gray-600 mb-4">Final Score: {score}</p>
            {isNewHighScore && (
              <p className="text-emerald-600 font-semibold mb-4">🎉 New High Score!</p>
            )}
            <p className="text-sm text-gray-500 mb-6">Click "Play Again" to try once more</p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Snake Game</h2>
            <p className="text-gray-600 mb-6">Use arrow keys to control your snake. Eat the red food to grow and increase your score!</p>
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <ArrowUp className="w-4 h-4" />
                <span>Move Up</span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowDown className="w-4 h-4" />
                <span>Move Down</span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Move Left</span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                <span>Move Right</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">Click "Start Game" to begin</p>
          </>
        )}
      </div>
    </div>
  );
};

export default GameOverlay;