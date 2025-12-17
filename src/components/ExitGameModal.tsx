import React from 'react';
import styles from './ExitGameModal.module.css';

interface ExitGameModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const ExitGameModal: React.FC<ExitGameModalProps> = ({ onConfirm, onCancel }) => {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Exit Game?</h2>
        <p className={styles.message}>
          Are you sure you want to exit? Your progress will be lost.
        </p>
        <div className={styles.actions}>
          <button className={styles.button} onClick={onConfirm}>
            Exit Game
          </button>
          <button className={`${styles.button} ${styles.buttonCancel}`} onClick={onCancel}>
            Continue Playing
          </button>
        </div>
      </div>
    </div>
  );
};

