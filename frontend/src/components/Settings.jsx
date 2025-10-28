/**
 * Settings Component - Game configuration and preferences
 * Placeholder for future settings options
 */
function Settings({ onBack }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Settings</h1>
      
      <div style={{ 
        border: '1px solid #ccc', 
        padding: '20px', 
        margin: '20px auto',
        maxWidth: '500px'
      }}>
        <p>Graphics settings will go here</p>
        <p>Sound settings will go here</p>
        <p>Other game preferences will go here</p>
      </div>
      
      <button 
        onClick={onBack}
        style={{ padding: '10px 20px' }}
      >
        Back to Menu
      </button>
    </div>
  );
}

export default Settings;