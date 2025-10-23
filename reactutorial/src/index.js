import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchQuote() {
    setLoading(true);
    setError(null);
    setQuote(null);
    try {
      const res = await fetch('https://api.quotable.io/random');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setQuote(data.content + ' — ' + data.author);
    } catch (err) {
      setError('Failed to load quote');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Reactive Buttons Demo</h1>

      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setCount(c => c + 1)}>
          Increment counter
        </button>
        <span style={{ marginLeft: 12 }}>Count: {count}</span>
      </div>

      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setShowMessage(s => !s)}>
          {showMessage ? 'Hide' : 'Show'} message
        </button>
        {showMessage && (
          <div style={{ marginTop: 8, color: '#333' }}>
            Hello — this message is toggled by the button.
          </div>
        )}
      </div>

      <div style={{ marginBottom: 16 }}>
        <button onClick={fetchQuote} disabled={loading}>
          {loading ? 'Loading…' : 'Fetch random quote'}
        </button>
        <div aria-live="polite" style={{ marginTop: 8, minHeight: 36 }}>
          {error && <span style={{ color: 'crimson' }}>{error}</span>}
          {quote && <blockquote style={{ margin: 0 }}>{quote}</blockquote>}
        </div>
      </div>
    </div>
  );
}