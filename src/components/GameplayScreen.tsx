import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Question, Grade, generateQuestionSet } from '../game/closestValueGenerator';
import { QuestionBoard } from './QuestionBoard';
import { OptionButton } from './OptionButton';
import { GameHUD } from './GameHUD';
import { ExitGameModal } from './ExitGameModal';
import { SuccessFeedback } from './SuccessFeedback';
import styles from './GameplayScreen.module.css';

interface GameplayScreenProps {
  grade: Grade;
  onComplete: (results: GameResults) => void;
  onBack: () => void;
}

export interface GameResults {
  totalPoints: number;
  correctCount: number;
  totalQuestions: number;
  coinsEarned: number;
}

const QUESTION_TIME = 20; // seconds per question
const QUESTIONS_PER_RUN = 10;

export const GameplayScreen: React.FC<GameplayScreenProps> = ({ grade, onComplete, onBack }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const correctCountRef = useRef(0);
  const [timePenalty, setTimePenalty] = useState(0);
  const [showCoinAnimation, setShowCoinAnimation] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showSuccessFeedback, setShowSuccessFeedback] = useState(false);
  
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());
  const timeRemainingRef = useRef<number>(QUESTION_TIME);

  // Confetti animation function
  const triggerConfetti = useCallback(() => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Launch confetti from multiple positions
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  }, []);

  // Initialize questions
  useEffect(() => {
    const questionSet = generateQuestionSet(grade, QUESTIONS_PER_RUN);
    setQuestions(questionSet);
    setTimeRemaining(QUESTION_TIME);
    timeRemainingRef.current = QUESTION_TIME;
  }, [grade]);

  const advanceToNextQuestion = useCallback(() => {
    setCurrentQuestionIndex(prev => {
      if (prev < questions.length - 1) {
        timeRemainingRef.current = QUESTION_TIME;
        setTimeRemaining(QUESTION_TIME);
        setSelectedIndex(null);
        setIsLocked(false);
        setTimePenalty(0);
        lastTimeRef.current = Date.now();
        return prev + 1;
      } else {
        // Game complete - use functional updates to get latest values
        setScore(currentScore => {
          setCoins(currentCoins => {
            onComplete({
              totalPoints: currentScore,
              correctCount: correctCountRef.current,
              totalQuestions: QUESTIONS_PER_RUN,
              coinsEarned: currentCoins,
            });
            return currentCoins;
          });
          return currentScore;
        });
        return prev;
      }
    });
  }, [questions.length, onComplete]);

  const handleTimeUp = useCallback(() => {
    if (isLocked) return;
    
    setIsLocked(true);
    setSelectedIndex(-1); // No selection
    
    // Wrong answer (timeout)
    const penalty = 25;
    setScore(prev => Math.max(0, prev - penalty));
    setTimePenalty(5);
    
    // Advance after delay
    setTimeout(() => {
      advanceToNextQuestion();
    }, 1500);
  }, [isLocked, advanceToNextQuestion]);

  // Timer logic with smooth countdown
  useEffect(() => {
    if (questions.length === 0 || isLocked) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      return;
    }

    let running = true;

    const updateTimer = () => {
      if (!running || isLocked) {
        running = false;
        return;
      }

      const now = Date.now();
      const delta = (now - lastTimeRef.current) / 1000; // seconds
      lastTimeRef.current = now;

      timeRemainingRef.current = Math.max(0, timeRemainingRef.current - delta);
      setTimeRemaining(timeRemainingRef.current);
      
      if (timeRemainingRef.current <= 0) {
        running = false;
        handleTimeUp();
        return;
      }
      
      if (running && !isLocked) {
        animationFrameRef.current = requestAnimationFrame(updateTimer);
      }
    };

    lastTimeRef.current = Date.now();
    timeRemainingRef.current = QUESTION_TIME;
    setTimeRemaining(QUESTION_TIME);
    animationFrameRef.current = requestAnimationFrame(updateTimer);

    return () => {
      running = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [questions.length, currentQuestionIndex, isLocked, handleTimeUp]);

  const handleOptionClick = (index: number) => {
    if (isLocked || selectedIndex !== null) return;

    setIsLocked(true);
    setSelectedIndex(index);
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = index === currentQuestion.correctIndex;
    const remainingTime = timeRemainingRef.current;
    
    if (isCorrect) {
      // Correct answer
      const basePoints = 100;
      const timeBonus = Math.floor(remainingTime * 5);
      const pointsEarned = basePoints + timeBonus;
      
      setScore(prev => prev + pointsEarned);
      setCoins(prev => prev + 1);
      correctCountRef.current += 1;
      setShowCoinAnimation(true);
      setShowSuccessFeedback(true);
      
      // Trigger confetti animation
      triggerConfetti();
      
      setTimeout(() => {
        setShowCoinAnimation(false);
        setShowSuccessFeedback(false);
      }, 2000);
    } else {
      // Wrong answer
      const penalty = 25;
      setScore(prev => Math.max(0, prev - penalty));
      setTimePenalty(5);
    }
    
    // Advance after delay - wait for graffiti animation if correct
    const delay = isCorrect ? 2000 : 900; // Wait longer if correct to show graffiti
    setTimeout(() => {
      advanceToNextQuestion();
    }, delay);
  };

  if (questions.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading questions...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className={styles.container}>
      <div className={styles.topRightHUD}>
        <GameHUD
          timeRemaining={timeRemaining}
          totalTime={QUESTION_TIME}
          score={score}
          coins={coins}
          timePenalty={timePenalty}
          showCoinAnimation={showCoinAnimation}
        />
      </div>
      
      <div className={styles.leftSection}>
        <div className={styles.questionSection}>
          <QuestionBoard
            target={currentQuestion.target}
            prompt="Choose the expression closest to the target"
          />
          
          <SuccessFeedback visible={showSuccessFeedback} />
          
          <div className={styles.optionsGrid}>
            {currentQuestion.options.map((option, index) => (
              <OptionButton
                key={index}
                expression={option.expression}
                result={option.result}
                isSelected={selectedIndex === index}
                isCorrect={isLocked && index === currentQuestion.correctIndex}
                isWrong={isLocked && selectedIndex === index && selectedIndex !== currentQuestion.correctIndex}
                onClick={() => handleOptionClick(index)}
                disabled={isLocked}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className={styles.bottomControls}>
        <button 
          className={styles.exitButton}
          onClick={() => setShowExitModal(true)}
          aria-label="Exit game"
        >
          Exit Game
        </button>
        
        <button className={styles.soundToggle} aria-label="Toggle sound">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </div>
      
      {showExitModal && (
        <ExitGameModal
          onConfirm={() => {
            setShowExitModal(false);
            onBack();
          }}
          onCancel={() => setShowExitModal(false)}
        />
      )}
    </div>
  );
};

