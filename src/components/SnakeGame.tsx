import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Direction } from '../types/game';
import { 
  INITIAL_SNAKE, 
  GAME_SPEED, 
  generateFood, 
  moveSnake, 
  checkCollision, 
  checkFoodCollision,
  getOppositeDirection
} from '../utils/gameLogic';
import { useLocalStorage } from '../hooks/useLocalStorage';
import GameBoard from './GameBoard';
import GameInfo from './GameInfo';
import GameControls from './GameControls';
import GameOverlay from './GameOverlay';

const SnakeGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: generateFood(INITIAL_SNAKE),
    direction: 'RIGHT',
    gameOver: false,
    score: 0,
    isPlaying: false,
  });

  const [highScore, setHighScore] = useLocalStorage('snakeHighScore', 0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const resetGame = useCallback(() => {
    const newSnake = INITIAL_SNAKE;
    setGameState({
      snake: newSnake,
      food: generateFood(newSnake),
      direction: 'RIGHT',
      gameOver: false,
      score: 0,
      isPlaying: false,
    });
    setIsNewHighScore(false);
  }, []);

  const startGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPlaying: true }));
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const gameLoop = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.isPlaying || prevState.gameOver) {
        return prevState;
      }

      const newSnake = moveSnake(prevState.snake, prevState.direction);
      const head = newSnake[0];

      if (checkCollision(head, newSnake)) {
        const finalScore = prevState.score;
        let newHighScore = highScore;
        let isNewHigh = false;

        if (finalScore > highScore) {
          newHighScore = finalScore;
          setHighScore(finalScore);
          isNewHigh = true;
        }

        setIsNewHighScore(isNewHigh);
        
        return {
          ...prevState,
          gameOver: true,
          isPlaying: false,
        };
      }

      let updatedSnake = newSnake;
      let newFood = prevState.food;
      let newScore = prevState.score;

      if (checkFoodCollision(head, prevState.food)) {
        updatedSnake = [...newSnake, prevState.snake[prevState.snake.length - 1]];
        newFood = generateFood(updatedSnake);
        newScore += 10;
      }

      return {
        ...prevState,
        snake: updatedSnake,
        food: newFood,
        score: newScore,
      };
    });
  }, [highScore, setHighScore]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (!gameState.isPlaying || gameState.gameOver) return;

    const { key } = event;
    let newDirection: Direction | null = null;

    switch (key) {
      case 'ArrowUp':
        newDirection = 'UP';
        break;
      case 'ArrowDown':
        newDirection = 'DOWN';
        break;
      case 'ArrowLeft':
        newDirection = 'LEFT';
        break;
      case 'ArrowRight':
        newDirection = 'RIGHT';
        break;
      default:
        return;
    }

    event.preventDefault();

    if (newDirection && getOppositeDirection(newDirection) !== gameState.direction) {
      setGameState(prev => ({ ...prev, direction: newDirection }));
    }
  }, [gameState.isPlaying, gameState.gameOver, gameState.direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    const interval = setInterval(gameLoop, GAME_SPEED);
    return () => clearInterval(interval);
  }, [gameLoop]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-4xl font-bold text-white mb-8 drop-shadow-lg">Snake Game</h1>
      
      <GameInfo score={gameState.score} highScore={highScore} />
      
      <div className="relative">
        <GameBoard snake={gameState.snake} food={gameState.food} />
        <GameOverlay 
          isPlaying={gameState.isPlaying}
          gameOver={gameState.gameOver}
          score={gameState.score}
          isNewHighScore={isNewHighScore}
        />
      </div>
      
      <GameControls
        isPlaying={gameState.isPlaying}
        gameOver={gameState.gameOver}
        onStart={startGame}
        onPause={pauseGame}
        onRestart={resetGame}
      />
    </div>
  );
};

export default SnakeGame;