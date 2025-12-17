import React from 'react';
import styles from './GameHUD.module.css';

interface GameHUDProps {
  timeRemaining: number;
  totalTime: number;
  score: number;
  coins: number;
  timePenalty?: number;
  showCoinAnimation?: boolean;
}

// totalTime is kept for potential future use (progress bar, etc.)

export const GameHUD: React.FC<GameHUDProps> = ({
  timeRemaining,
  totalTime: _totalTime, // Reserved for future use (progress bar, etc.)
  score: _score, // Reserved for future use
  coins,
  timePenalty: _timePenalty, // Reserved for future use
  showCoinAnimation = false,
}) => {
  const isLowTime = timeRemaining <= 5;

  return (
    <div className={styles.hud}>
      <div className={styles.timerContainer}>
        <div className={styles.timerIcon}>
          <div className={`${styles.timer} ${isLowTime ? styles.lowTime : ''}`}>
            {Math.ceil(timeRemaining)}
          </div>
        </div>
      </div>
      
      <div className={`${styles.coinContainer} ${showCoinAnimation ? styles.coinPulse : ''}`}>
        <div className={styles.coinIcon}>
          <div className={styles.coinValue}>{coins}</div>
        </div>
        {showCoinAnimation && (
          <div className={styles.coinBadge}>+1</div>
        )}
      </div>
    </div>
  );
};

