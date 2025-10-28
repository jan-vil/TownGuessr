import { useState } from 'react';

/**
 * DifficultyScreen Component - Allows player to choose game difficulty
 * Shows different difficulty options with descriptions
 */
function DifficultyScreen({ onStartGame, onBack }) {
  // State to track selected difficulty
  const [selectedDifficulty, setSelectedDifficulty] = useState('easy');
  
  // Difficulty descriptions
  const difficultyDescriptions = {
    easy: 'Easy: Larger map area, more time to guess, obvious landmarks visible.',
    medium: 'Medium: Standard map area, moderate time limit, some landmarks visible.',
    hard: 'Hard: Small map area, limited time, minimal landmarks shown.'
  };

  /**
   * Handle starting the game with selected difficulty
   */
  const handleStartGame = () => {
    onStartGame(selectedDifficulty);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Select Difficulty</h1>
      
      {/* Difficulty selection buttons */}
      <div style={{ margin: '20px' }}>
        {['easy', 'medium', 'hard'].map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => setSelectedDifficulty(difficulty)}
            style={{
              padding: '10px 20px',
              margin: '5px',
              backgroundColor: selectedDifficulty === difficulty ? '#4CAF50' : '#ddd'
            }}
          >
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Difficulty description display */}
      <div style={{
        border: '1px solid #ccc',
        padding: '15px',
        margin: '20px auto',
        maxWidth: '500px',
        minHeight: '60px'
      }}>
        <p>{difficultyDescriptions[selectedDifficulty]}</p>
      </div>
      
      {/* Action buttons */}
      <div>
        <button 
          onClick={handleStartGame}
          style={{ padding: '10px 20px', margin: '5px' }}
        >
          Play
        </button>
        <button 
          onClick={onBack}
          style={{ padding: '10px 20px', margin: '5px' }}
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}

export default DifficultyScreen;