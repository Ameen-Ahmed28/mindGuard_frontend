/**
 * Pendulum Focus Game Component.
 * A simple attention priming game where users follow a pendulum with their eyes.
 * Uses the Kaif UI Pendulum component with framer-motion.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, RotateCcw, ArrowRight, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import Card from '../common/Card';

const GAME_DURATION = 30; // seconds

// Kaif UI Pendulum Component integrated here
const Pendulum = ({ className = '' }) => {
  return (
    <div
      className={`w-full h-full flex items-start justify-center overflow-hidden ${className}`}
    >
      <div className="relative flex flex-col items-center justify-center pt-4">
        {/* Pendulum */}
        <motion.div
          className="pendulum flex flex-col items-center justify-center"
          style={{
            transformOrigin: '50% 0%',
          }}
          animate={{
            rotate: [35, -35, 35],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: [0.6, 0, 0.4, 1],
          }}
        >
          {/* Stick */}
          <div className="w-[1px] h-[200px] sm:h-[240px] md:h-[280px] lg:h-[320px] bg-white"></div>

          {/* Ball */}
          <motion.div
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-white"
            style={{
              boxShadow: 'inset 0 0 80px white, 0 0 30px white',
            }}
            animate={{
              boxShadow: [
                'inset 0 0 50px white, 0 0 20px white',
                'inset 0 0 80px white, 0 0 30px white',
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: [0.6, 0, 0.4, 1],
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export function PendulumGame() {
  const navigate = useNavigate();
  
  const [gameState, setGameState] = useState('idle'); // idle, playing, completed
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [attentionScore, setAttentionScore] = useState(0);

  // Start the game
  const startGame = () => {
    setGameState('playing');
    setTimeLeft(GAME_DURATION);
    setAttentionScore(0);
  };

  // Timer countdown and score increment
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    const scoreInterval = setInterval(() => {
      setAttentionScore(prev => Math.min(prev + 3, 100));
    }, 1000);
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('completed');
          clearInterval(scoreInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => {
      clearInterval(timer);
      clearInterval(scoreInterval);
    };
  }, [gameState]);

  const handleContinue = () => {
    navigate('/assessment');
  };

  const handleRestart = () => {
    startGame();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary text-sm mb-4">
            <Eye className="w-4 h-4" />
            Attention Priming
          </div>
          <h1 className="text-3xl font-bold mb-2">Focus Exercise</h1>
          <p className="text-gray-400">
            Follow the pendulum with your eyes to improve focus before the assessment
          </p>
        </div>

        <Card className="overflow-hidden">
          {/* Pendulum Container */}
          <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-lg overflow-hidden" style={{ height: '400px' }}>
            <Pendulum className="absolute inset-0" />
            
            {/* Timer Overlay */}
            {gameState === 'playing' && (
              <div className="absolute top-4 right-4 bg-dark/80 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-2xl font-mono font-bold text-white">
                  {timeLeft}s
                </span>
              </div>
            )}
            
            {/* Score Overlay */}
            {gameState === 'playing' && (
              <div className="absolute top-4 left-4 bg-dark/80 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-sm text-gray-300">Focus Score: </span>
                <span className="text-lg font-bold text-success">{attentionScore}%</span>
              </div>
            )}
            
            {/* Idle State Overlay */}
            {gameState === 'idle' && (
              <div className="absolute inset-0 flex items-center justify-center bg-dark/50 backdrop-blur-sm">
                <div className="text-center">
                  <p className="text-white text-lg mb-2">Ready to begin?</p>
                  <p className="text-gray-300 text-sm">Click Start to begin the focus exercise</p>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="p-6 border-t border-gray-200">
            {gameState === 'idle' && (
              <div className="text-center">
                <p className="text-gray-400 mb-6">
                  This brief exercise helps improve your focus before answering the questionnaire.
                  Simply watch the pendulum swing back and forth.
                </p>
                <Button onClick={startGame} size="lg" icon={Play}>
                  Start Exercise
                </Button>
              </div>
            )}
            
            {gameState === 'playing' && (
              <div className="text-center">
                <p className="text-gray-400">
                  Follow the pendulum with your eyes. Keep your head still and let your eyes track the movement.
                </p>
              </div>
            )}
            
            {gameState === 'completed' && (
              <div className="text-center">
                <div className="mb-6">
                  <p className="text-gray-400 mb-2">Exercise Complete!</p>
                  <p className="text-4xl font-bold text-success">{attentionScore}%</p>
                  <p className="text-sm text-gray-500 mt-1">Focus Score (for analytics only)</p>
                </div>
                <div className="flex gap-4 justify-center">
                  <Button variant="outline" onClick={handleRestart} icon={RotateCcw}>
                    Try Again
                  </Button>
                  <Button onClick={handleContinue} icon={ArrowRight} iconPosition="right">
                    Continue to Questionnaire
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>

        <p className="text-center text-gray-500 text-sm mt-6">
          <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}

export default PendulumGame;
