/**
 * MainMenu Component - Navigation hub after login
 * Provides access to all main game features
 */
function MainMenu({ onNavigate, onExit, username }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Main Menu</h1>
      <p>Welcome, {username}!</p>
      
      <div style={{ margin: '20px' }}>
        {/* Play button - navigates to difficulty selection */}
        <button 
          onClick={() => onNavigate('difficulty')}
          style={{ display: 'block', width: '200px', margin: '10px auto', padding: '10px' }}
        >
          Play
        </button>
        
        {/* Ranking button - shows leaderboard */}
        <button 
          onClick={() => onNavigate('ranking')}
          style={{ display: 'block', width: '200px', margin: '10px auto', padding: '10px' }}
        >
          Ranking
        </button>
        
        {/* Settings button - goes to settings page */}
        <button 
          onClick={() => onNavigate('settings')}
          style={{ display: 'block', width: '200px', margin: '10px auto', padding: '10px' }}
        >
          Settings
        </button>
        
        {/* Exit button - closes the application */}
        <button 
          onClick={onExit}
          style={{ display: 'block', width: '200px', margin: '10px auto', padding: '10px', backgroundColor: '#ff4444' }}
        >
          Exit
        </button>
      </div>
    </div>
  );
}

export default MainMenu;