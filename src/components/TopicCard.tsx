import React from 'react';
import styles from './TopicCard.module.css';

interface TopicCardProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  onClick: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ title, subtitle, selected, onClick }) => {
  return (
    <div
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={onClick}
    >
      <div className={styles.iconPlaceholder}>
        {/* TODO: Replace with actual BrainRacers mascot/icon asset */}
        <div className={styles.iconInner}>🧠</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
};

