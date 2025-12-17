import React, { useState } from 'react';
import { TopicCard } from './TopicCard';
import styles from './TopicsScreen.module.css';

interface TopicsScreenProps {
  onStart: (grade: number) => void;
}

export const TopicsScreen: React.FC<TopicsScreenProps> = ({ onStart }) => {
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<number>(3);
  const [selectedSubject, setSelectedSubject] = useState<string>('MATH');

  const topics = [
    {
      id: 'closest-value',
      title: 'Closest Value',
      subtitle: 'Pick the option closest to the target',
    },
    // TODO: Add more topics when integrating with BrainRacers API
  ];

  const filteredTopics = topics.filter(topic =>
    topic.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTopicClick = (topicId: string) => {
    const newSelected = new Set(selectedTopics);
    if (newSelected.has(topicId)) {
      newSelected.delete(topicId);
    } else {
      newSelected.add(topicId);
    }
    setSelectedTopics(newSelected);
  };

  const handleSelectAll = () => {
    setSelectedTopics(new Set(filteredTopics.map(t => t.id)));
  };

  const handleDeselectAll = () => {
    setSelectedTopics(new Set());
  };

  const canStart = selectedTopics.size > 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => {/* TODO: Navigate back */}}>
          &lt; Back
        </button>
        
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search For Topics"
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className={styles.headerRight}>
          <button
            className={`${styles.startButton} ${canStart ? styles.enabled : ''}`}
            onClick={canStart ? () => onStart(selectedGrade) : undefined}
            disabled={!canStart}
          >
            START
          </button>
          <div className={styles.selectActions}>
            <button className={styles.selectLink} onClick={handleSelectAll}>
              Select All
            </button>
            <span className={styles.divider}>|</span>
            <button className={styles.selectLink} onClick={handleDeselectAll}>
              Deselect All
            </button>
          </div>
        </div>
      </div>

      <div className={styles.subjectTabs}>
        <button
          className={`${styles.tab} ${selectedSubject === 'MATH' ? styles.active : ''}`}
          onClick={() => setSelectedSubject('MATH')}
        >
          MATH
        </button>
        <button
          className={`${styles.tab} ${styles.tabEnglish} ${selectedSubject === 'ENGLISH' ? styles.active : ''}`}
          onClick={() => setSelectedSubject('ENGLISH')}
          disabled
        >
          ENGLISH
        </button>
        <button
          className={`${styles.tab} ${styles.tabAptitude} ${selectedSubject === 'APTITUDE' ? styles.active : ''}`}
          onClick={() => setSelectedSubject('APTITUDE')}
          disabled
        >
          APTITUDE
        </button>
        <button
          className={`${styles.tab} ${styles.tabMore} ${selectedSubject === 'MORE' ? styles.active : ''}`}
          onClick={() => setSelectedSubject('MORE')}
          disabled
        >
          MORE
        </button>
      </div>

      <div className={styles.gradeSection}>
        <span className={styles.gradeLabel}>Grade:</span>
        <div className={styles.gradeChips}>
          {[3, 4, 5, 6].map((grade) => (
            <button
              key={grade}
              className={`${styles.gradeChip} ${selectedGrade === grade ? styles.active : ''}`}
              onClick={() => setSelectedGrade(grade)}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.topicsGrid}>
        {filteredTopics.map((topic) => (
          <TopicCard
            key={topic.id}
            title={topic.title}
            subtitle={topic.subtitle}
            selected={selectedTopics.has(topic.id)}
            onClick={() => handleTopicClick(topic.id)}
          />
        ))}
      </div>
    </div>
  );
};

