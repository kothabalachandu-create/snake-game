/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, RotateCcw } from 'lucide-react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const spawnFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
    spawnFood(INITIAL_SNAKE);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prev) => {
      const head = prev[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prev;
      }

      // Self collision
      if (prev.some((s) => s.x === newHead.x && s.y === newHead.y)) {
        setIsGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        spawnFood(newSnake);
        setSpeed((s) => Math.max(80, s - 2));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, highScore, spawnFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const animate = (time: number) => {
    if (time - lastUpdateRef.current > speed) {
      moveSnake();
      lastUpdateRef.current = time;
    }
    gameLoopRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(animate);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, speed]);

  return (
    <div id="game-container" className="flex flex-col items-center gap-6 p-4">
      <div className="flex w-full max-w-[400px] justify-between items-end">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-cyan-400 opacity-70 font-mono">Current Score</span>
          <span className="text-4xl font-bold text-white font-mono drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-yellow-400 opacity-80">
            <Trophy size={14} />
            <span className="text-[10px] uppercase tracking-widest font-mono">High Score</span>
          </div>
          <span className="text-2xl font-bold text-white font-mono opacity-80">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-cyan-500/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)]"
        style={{ width: 400, height: 400 }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-10 pointer-events-none">
          {Array.from({ length: 400 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-cyan-500/20" />
          ))}
        </div>

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${segment.x}-${segment.y}-${i}`}
            className={`absolute rounded-sm ${i === 0 ? 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10' : 'bg-cyan-600/60'}`}
            initial={false}
            animate={{
              left: segment.x * 20,
              top: segment.y * 20,
              scale: i === 0 ? 1.1 : 1,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{ width: 19, height: 19 }}
          />
        ))}

        {/* Food */}
        <motion.div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.8)]"
          animate={{
            left: food.x * 20 + 2,
            top: food.y * 20 + 2,
            scale: [1, 1.2, 1],
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          style={{ width: 15, height: 15 }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20"
            >
              {isGameOver ? (
                <div className="text-center space-y-4">
                  <h2 className="text-5xl font-black text-fuchsia-500 italic uppercase tracking-tighter">System Crash</h2>
                  <p className="text-white/60 font-mono text-sm tracking-widest uppercase mb-6">Execution terminating...</p>
                  <button
                    onClick={resetGame}
                    className="group relative px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest transition-all hover:bg-cyan-400 flex items-center gap-2 mx-auto"
                  >
                    <RotateCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                    Reboot
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter">Standby</h2>
                  <p className="text-white/60 font-mono text-sm tracking-widest uppercase mb-6">Press Space to continue</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="group px-8 py-3 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-2 mx-auto"
                  >
                    <Play size={18} fill="currentColor" />
                    Resume
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-8 text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full border border-white/20" />
          <span>Arrows to navigate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full border border-white/20" />
          <span>Space to pause</span>
        </div>
      </div>
    </div>
  );
}
