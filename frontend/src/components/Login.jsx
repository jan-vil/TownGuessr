import { useState } from 'react';

/**
 * Login Component - First page shown when opening the game
 * Handles user authentication with username and password
 */
function Login({ onLogin }) {
  // State to store username and password input values
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  /**
   * Handle form submission
   * For now, just passes the username to parent component
   * In a real app, this would validate credentials with a backend
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page refresh
    console.log('Login attempt:', { username, password });
    
    // For demo purposes, always "successfully" log in
    onLogin(username);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Town Guesser Game</h1>
      <h2>Login</h2>
      
      {/* Login form */}
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '10px' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: '8px', margin: '5px' }}
          />
        </div>
        <div style={{ margin: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '8px', margin: '5px' }}
          />
        </div>
        <button 
          type="submit"
          style={{ padding: '10px 20px', margin: '10px' }}
        >
          Log In
        </button>
      </form>
      
      <p>Enter any username/password for demo</p>
    </div>
  );
}

export default Login;