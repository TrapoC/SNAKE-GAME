import React from 'react';
import { Trophy, Target } from 'lucide-react';

interface GameInfoProps {
  score: number;
  highScore: number;
}

const GameInfo: React.FC<GameInfoProps> = ({ score, highScore }) => {
  return (
    <div className="flex gap-6 mb-6">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg border border-white/20">
        <Target className="w-5 h-5 text-blue-600" />
        <span className="font-semibold text-gray-800">Score: {score}</span>
      </div>
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg border border-white/20">
        <Trophy className="w-5 h-5 text-yellow-600" />
        <span className="font-semibold text-gray-800">Best: {highScore}</span>
      </div>
    </div>
  );
};

export default GameInfo;