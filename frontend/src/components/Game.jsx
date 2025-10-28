import { MapContainer, TileLayer } from 'react-leaflet';

/**
 * Game Component - Main gameplay screen
 * Displays the map and game interface
 */
function Game({ onExit, difficulty }) {
  // Default coordinates (London)
  const defaultPosition = [51.505, -0.09];
  
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Game - {difficulty} Mode</h2>
        {/* Exit button to return to main menu */}
        <button 
          onClick={onExit}
          style={{ padding: '10px 20px' }}
        >
          Exit to Menu
        </button>
      </div>
      
      <p>Guess which town you're looking at!</p>
      
      {/* Map container - this will display the OpenStreetMap */}
      <div style={{ height: '500px', width: '100%', border: '2px solid #ccc' }}>
        <MapContainer 
          center={defaultPosition} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </MapContainer>
      </div>
      
      {/* Placeholder for future game elements */}
      <div style={{ marginTop: '20px' }}>
        <p>Game interface will go here (guess input, timer, score, etc.)</p>
      </div>
    </div>
  );
}

export default Game;