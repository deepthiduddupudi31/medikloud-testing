'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [message, setMessage] = useState('Loading...');
  const [demoStatus, setDemoStatus] = useState('Not Clicked');

  useEffect(() => {
    fetch('http://localhost:4000/api/messages')
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setMessage(data.message);
      })
      .catch((err) => {
        setMessage('Error fetching data');
        alert('Error: Failed to fetch data from backend!');
      });
  }, []);

  return (
    <div className="container">
      <h1>Frontend & Backend Integration</h1>
      <p>Message from Backend:</p>
      <h2>{message}</h2>
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ccc' }}>
        <h3>Playwright Demo</h3>
        <p data-testid="demo-status">{demoStatus}</p>
        <button
          data-testid="demo-button"
          onClick={() => setDemoStatus(prev => prev === 'Clicked!' ? 'Not Clicked' : 'Clicked!')}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          {demoStatus === 'Clicked!' ? 'Reset' : 'Click me'}
        </button>
      </div>
    </div>
  );
}
