import { useState } from 'react';

export default function Login({ onLoginSuccess, onBack }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    onLoginSuccess(name || 'User');
  };

  return (
    <div style={{ maxWidth: '360px', margin: '60px auto', fontFamily: 'sans-serif' }}>
      <h2>Sign In to SunPeak Solar</h2>
      <div style={{ marginBottom: '12px' }}>
        <label>Email or Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        style={{
          padding: '10px',
          width: '100%',
          backgroundColor: '#f59e0b',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginBottom: '8px'
        }}
      >
        Submit
      </button>
      <button
        type="button"
        onClick={onBack}
        style={{ padding: '8px', width: '100%', cursor: 'pointer' }}
      >
        Back to Home
      </button>
    </div>
  );
}
