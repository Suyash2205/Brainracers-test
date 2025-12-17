import { useState } from 'react';
import { TopicsScreen } from './components/TopicsScreen';
import { StartScreen } from './components/StartScreen';
import { GameplayScreen, GameResults } from './components/GameplayScreen';
import { ResultsModal } from './components/ResultsModal';
import { Grade } from './game/closestValueGenerator';
import styles from './App.module.css';
import './styles/tokens.css';

type Screen = 'topics' | 'start' | 'gameplay' | 'results';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('topics');
  const [selectedGrade, setSelectedGrade] = useState<Grade>(3);
  const [gameResults, setGameResults] = useState<GameResults | null>(null);

  const handleStartFromTopics = (grade: number) => {
    setSelectedGrade(grade as Grade);
    setCurrentScreen('start');
  };

  const handleStartFromStartScreen = () => {
    setCurrentScreen('gameplay');
  };

  const handleBackToTopics = () => {
    setCurrentScreen('topics');
    setGameResults(null);
  };

  const handleGameComplete = (results: GameResults) => {
    setGameResults(results);
    setCurrentScreen('results');
  };

  const handlePlayAgain = () => {
    setGameResults(null);
    setCurrentScreen('gameplay');
  };

  return (
    <div className={styles.app}>
      <div className="doodle-bg">
        {currentScreen === 'topics' && (
          <TopicsScreen onStart={handleStartFromTopics} />
        )}
        
        {currentScreen === 'start' && (
          <StartScreen
            onStart={handleStartFromStartScreen}
            onBack={handleBackToTopics}
          />
        )}
        
        {currentScreen === 'gameplay' && (
          <GameplayScreen
            grade={selectedGrade}
            onComplete={handleGameComplete}
            onBack={handleBackToTopics}
          />
        )}
        
        {currentScreen === 'results' && gameResults && (
          <>
            <TopicsScreen onStart={handleStartFromTopics} />
            <ResultsModal
              totalPoints={gameResults.totalPoints}
              correctCount={gameResults.correctCount}
              totalQuestions={gameResults.totalQuestions}
              coinsEarned={gameResults.coinsEarned}
              onPlayAgain={handlePlayAgain}
              onBackToTopics={handleBackToTopics}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;

