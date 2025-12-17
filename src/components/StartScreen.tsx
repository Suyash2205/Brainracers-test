import React, { useState } from 'react';
import styles from './StartScreen.module.css';

interface StartScreenProps {
  onStart: () => void;
  onBack: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, onBack }) => {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={onBack}>
        &lt; Back
      </button>
      
      <div className={styles.content}>
        <h1 className={styles.title}>You got this!</h1>
        
        <div className={styles.loadingCircle}></div>
        
        <div className={styles.mascot}>
          {/* TODO: Replace with actual BrainRacers mascot SVG/PNG asset */}
          <div className={styles.mascotPlaceholder}>
            <div className={styles.mascotHead}>
              <div className={styles.mascotBrain}>🧠</div>
            </div>
            <div className={styles.mascotBody}></div>
          </div>
        </div>
        
        <button className={styles.startButton} onClick={onStart}>
          START
        </button>
      </div>
      
      <button
        className={styles.soundToggle}
        onClick={() => setIsMuted(!isMuted)}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
            <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
        )}
      </button>
    </div>
  );
};

