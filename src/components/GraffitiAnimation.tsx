import React, { useEffect, useState, useMemo } from 'react';
import styles from './GraffitiAnimation.module.css';

interface GraffitiAnimationProps {
  message: string;
  onComplete: () => void;
}

const POSITIVE_MESSAGES = [
  "Great job!",
  "Awesome!",
  "You're amazing!",
  "Perfect!",
  "Excellent!",
  "Fantastic!",
  "Well done!",
  "Brilliant!",
  "Outstanding!",
  "Superb!",
];

const SHAPE_COUNT = 12; // Reduced from 20 for better performance

export const GraffitiAnimation: React.FC<GraffitiAnimationProps> = ({ message, onComplete }) => {
  const [visible, setVisible] = useState(false);

  // Memoize shape positions to prevent re-renders
  const shapePositions = useMemo(() => {
    return Array.from({ length: SHAPE_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 0.5,
      type: i % 8,
    }));
  }, []);

  const displayMessage = useMemo(() => 
    message || POSITIVE_MESSAGES[Math.floor(Math.random() * POSITIVE_MESSAGES.length)],
    [message]
  );

  useEffect(() => {
    // Trigger animation
    setVisible(true);
    
    // Hide after animation completes
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 300); // Reduced wait time
    }, 1500); // Reduced from 2000ms

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`${styles.container} ${visible ? styles.visible : ''}`}>
      <div className={styles.shapes}>
        {/* Confetti shapes */}
        {shapePositions.map((shape) => (
          <div
            key={shape.id}
            className={`${styles.shape} ${styles[`shape${shape.type}`]}`}
            style={{
              left: `${shape.left}%`,
              top: `${shape.top}%`,
              animationDelay: `${shape.delay}s`,
            }}
          />
        ))}
      </div>
      <div className={styles.text}>{displayMessage}</div>
    </div>
  );
};

