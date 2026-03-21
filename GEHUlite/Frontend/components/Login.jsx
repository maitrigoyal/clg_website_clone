import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Proxy handles /api routing to localhost:5000
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        onLogin(data.user);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error connecting to backend.');
    }
    setLoading(false);
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100%'
    }}>
      <div className="glass-panel" style={{
        padding: '50px', width: '100%', maxWidth: '450px', 
        display: 'flex', flexDirection: 'column', gap: '30px', position: 'relative'
      }}>
        
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            GEHU <span className="gradient-text">Connect</span>
          </h1>
          <p style={{ color: '#a0a0b0' }}>Student Portal Redesign</p>
        </div>

        {error && <div style={{ 
          background: 'rgba(255, 75, 75, 0.1)', borderLeft: '3px solid #ff4b4b', 
          padding: '12px 15px', borderRadius: '4px', fontSize: '0.9rem' 
        }}>
          {error}
        </div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#ccc' }}>Student ID</label>
            <input 
              type="text" 
              placeholder="e.g. 2418628" 
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              style={{
                width: '100%', padding: '14px', borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#ccc' }}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '14px', borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease'
              }}
              required
            />
          </div>

          <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: '10px' }}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
        
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#888' }}>
          Developed by Avengers Team
        </p>

      </div>
    </div>
  );
}
