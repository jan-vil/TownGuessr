import { useState } from 'react';
import Login from './components/Login';
import MainMenu from './components/MainMenu';
import DifficultyScreen from './components/DifficultyScreen';
import Game from './components/Game';
import Ranking from './components/Ranking';
import Settings from './components/Settings';
import './App.css';

/**
 * Main App Component - Handles navigation between all screens
 * Manages the current view and user state
 */
function App() {
  // State to track current screen and user info
  const [currentView, setCurrentView] = useState('login');
  const [username, setUsername] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('easy');

  /**
   * Handle user login - switches to main menu
   */
  const handleLogin = (user) => {
    setUsername(user);
    setCurrentView('mainmenu');
  };

  /**
   * Handle navigation between different screens
   */
  const handleNavigation = (view) => {
    setCurrentView(view);
  };

  /**
   * Handle starting game with selected difficulty
   */
  const handleStartGame = (difficulty) => {
    setSelectedDifficulty(difficulty);
    setCurrentView('game');
  };

  /**
   * Handle app exit (in a real app, this would close the window)
   */
  const handleExit = () => {
    alert('In a real application, this would close the game window');
    // For web: window.close(); but browsers often block this
    console.log('Exit game');
  };

  /**
   * Render the appropriate component based on current view
   */
  const renderCurrentView = () => {
    switch (currentView) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      
      case 'mainmenu':
        return (
          <MainMenu 
            onNavigate={handleNavigation}
            onExit={handleExit}
            username={username}
          />
        );
      
      case 'difficulty':
        return (
          <DifficultyScreen 
            onStartGame={handleStartGame}
            onBack={() => handleNavigation('mainmenu')}
          />
        );
      
      case 'game':
        return (
          <Game 
            onExit={() => handleNavigation('mainmenu')}
            difficulty={selectedDifficulty}
          />
        );
      
      case 'ranking':
        return <Ranking onBack={() => handleNavigation('mainmenu')} />;
      
      case 'settings':
        return <Settings onBack={() => handleNavigation('mainmenu')} />;
      
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  );
}

export default App;