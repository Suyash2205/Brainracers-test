import React from 'react';
import styles from './QuestionBoard.module.css';

interface QuestionBoardProps {
  target: number;
  prompt: string;
}

export const QuestionBoard: React.FC<QuestionBoardProps> = ({ target, prompt }) => {
  return (
    <div className={styles.board}>
      <div className={styles.targetSection}>
        <div className={styles.targetLabel}>Target:</div>
        <div className={styles.targetValue}>{target}</div>
      </div>
      <div className={styles.prompt}>{prompt}</div>
    </div>
  );
};

