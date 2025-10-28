/**
 * Ranking Component - Displays player rankings and scores
 * Will eventually fetch data from a database
 */
function Ranking({ onBack }) {
  // Mock ranking data - will be replaced with real database data
  const mockRankings = [
    { rank: 1, username: 'Player1', score: 1500 },
    { rank: 2, username: 'Player2', score: 1200 },
    { rank: 3, username: 'Player3', score: 900 },
    { rank: 4, username: 'Player4', score: 750 },
    { rank: 5, username: 'Player5', score: 600 },
  ];

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Leaderboard</h1>
      
      {/* Ranking table */}
      <div style={{ 
        margin: '20px auto', 
        maxWidth: '600px',
        border: '1px solid #ccc'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Rank</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Player</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Score</th>
            </tr>
          </thead>
          <tbody>
            {mockRankings.map((player) => (
              <tr key={player.rank}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{player.rank}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{player.username}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{player.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p>This will show real data from the database in the future</p>
      
      {/* Back button */}
      <button 
        onClick={onBack}
        style={{ padding: '10px 20px', margin: '10px' }}
      >
        Back to Menu
      </button>
    </div>
  );
}

export default Ranking;