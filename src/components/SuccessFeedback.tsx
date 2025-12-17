import React from 'react';
import styles from './SuccessFeedback.module.css';

interface SuccessFeedbackProps {
  visible: boolean;
}

export const SuccessFeedback: React.FC<SuccessFeedbackProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div className={styles.container}>
      <div className={styles.character}>
        <div className={styles.helmet}>
          <div className={styles.helmetPattern}></div>
          <div className={styles.goggles}></div>
        </div>
        <div className={styles.body}></div>
      </div>
      <div className={styles.speechBubble}>
        <div className={styles.message}>GREAT GOING!</div>
      </div>
    </div>
  );
};

