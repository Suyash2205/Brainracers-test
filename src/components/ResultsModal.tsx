import React from 'react';
import styles from './ResultsModal.module.css';

interface ResultsModalProps {
  totalPoints: number;
  correctCount: number;
  totalQuestions: number;
  coinsEarned: number;
  onPlayAgain: () => void;
  onBackToTopics: () => void;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({
  totalPoints,
  correctCount,
  totalQuestions,
  coinsEarned,
  onPlayAgain,
  onBackToTopics,
}) => {
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Race Results</h2>
        
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.statLabel}>Total Points</div>
            <div className={styles.statValue}>{totalPoints}</div>
          </div>
          
          <div className={styles.statItem}>
            <div className={styles.statLabel}>Correct Answers</div>
            <div className={styles.statValue}>
              {correctCount} / {totalQuestions}
            </div>
            <div className={styles.percentage}>{percentage}%</div>
          </div>
          
          <div className={styles.statItem}>
            <div className={styles.statLabel}>Coins Earned</div>
            <div className={styles.statValue}>
              <span className={styles.coinIcon}>🪙</span> {coinsEarned}
            </div>
          </div>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.button} onClick={onPlayAgain}>
            Play Again
          </button>
          <button className={`${styles.button} ${styles.buttonSecondary}`} onClick={onBackToTopics}>
            Back to Topics
          </button>
        </div>
      </div>
    </div>
  );
};

