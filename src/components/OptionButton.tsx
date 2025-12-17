import React from 'react';
import styles from './OptionButton.module.css';

interface OptionButtonProps {
  expression: string;
  result: number;
  isSelected: boolean;
  isCorrect: boolean;
  isWrong: boolean;
  onClick: () => void;
  disabled: boolean;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
  expression,
  result,
  isSelected,
  isCorrect,
  isWrong,
  onClick,
  disabled,
}) => {
  return (
    <button
      className={`
        ${styles.button}
        ${isSelected ? styles.selected : ''}
        ${isCorrect ? styles.correct : ''}
        ${isWrong ? styles.wrong : ''}
        ${disabled ? styles.disabled : ''}
      `}
      onClick={onClick}
      disabled={disabled}
    >
      <div className={styles.expression}>{expression}</div>
      <div className={styles.result}>= {result}</div>
      {isCorrect && (
        <div className={styles.checkmark}>✓</div>
      )}
    </button>
  );
};

