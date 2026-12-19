import { useEffect, useState } from 'react';

function App() {
  // Store the welcome message received from the Express backend
  const [welcomeMessage, setWelcomeMessage] = useState('');
  // Store the MERN stack cards returned by the backend
  const [mernOverview, setMernOverview] = useState([]);
  // Store server response timestamp
  const [timestamp, setTimestamp] = useState('');
  // Track loading and error states while calling the API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch the welcome message from the Express backend API (/api/welcome)
  const fetchWelcomeMessage = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/welcome');
      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }
      const data = await response.json();
      setWelcomeMessage(data.message);
      setMernOverview(data.mernOverview || []);
      setTimestamp(data.timestamp || '');
    } catch (err) {
      setError(
        err.message ||
          'Could not connect to Express backend. Make sure backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Automatically call the backend API when the component first loads
  useEffect(() => {
    fetchWelcomeMessage();
  }, []);

  return (
    <div className="container">
      <header className="hero-card">
        <span className="badge">Web Programming IV &bull; Experiment 1</span>
        <h1>Introduction to MERN Stack</h1>
        <p className="subtitle">
          Connecting a React.js Frontend to an Express.js &amp; Node.js Backend
        </p>
      </header>

      {/* Section displaying the live welcome message from the Express backend */}
      <section className="status-card">
        <div className="status-header">
          <h2>Message from Express Backend</h2>
          <button
            type="button"
            className="refresh-btn"
            onClick={fetchWelcomeMessage}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh Message'}
          </button>
        </div>

        {loading && (
          <p className="info-text">Connecting to Express backend...</p>
        )}

        {error && (
          <div className="error-box" role="alert">
            <strong>Connection Error:</strong> {error}
          </div>
        )}

        {!loading && !error && (
          <div className="welcome-box">
            <p className="welcome-text">{welcomeMessage}</p>
            {timestamp && (
              <span className="timestamp">Server Time: {timestamp}</span>
            )}
          </div>
        )}
      </section>

      {/* Section explaining the 4 layers of the MERN Stack */}
      <section className="mern-section">
        <h2>MERN Stack Architecture</h2>
        <div className="architecture-flow">
          <span>React.js (Frontend UI)</span>
          <span>&rarr;</span>
          <span>Express.js + Node.js (Backend API)</span>
          <span>&rarr;</span>
          <span>MongoDB (Database)</span>
        </div>

        <div className="mern-grid">
          {mernOverview.map((item) => (
            <article key={item.letter} className="mern-card">
              <div className="mern-letter">{item.letter}</div>
              <h3>{item.name}</h3>
              <p>{item.role}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
