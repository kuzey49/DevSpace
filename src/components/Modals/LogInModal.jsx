import React, { useState } from 'react';
import { X, Cpu } from 'lucide-react';

import { API_URL } from '../../config';

const LogInModal = ({ onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      
      if (data.success) {
        setError('');
        // Map backend user to frontend expectations
        const mappedUser = { ...data.user, name: `${data.user.username} (${data.user.role})` };
        onLogin(mappedUser);
      } else {
        setError(data.message || 'Invalid username or password!');
      }
    } catch (err) {
      setError('Connection error. Is backend running?');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{padding: '2rem', display: 'flex', gap: '2rem'}}>
        {onClose && <button className="close-btn" onClick={onClose}><X size={24} /></button>}
        
        <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Cpu size={80} color="var(--text-muted)" />
        </div>
        
        <div style={{flex: 1}}>
          <h2 style={{marginBottom: '0.5rem'}}>LOG IN</h2>
          <p style={{color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem'}}>
            {!onClose ? "Login required to access Dashboard" : "Log in to your account!"}
          </p>
          
          {error && <p style={{color: '#ff4757', fontSize: '0.8rem', marginBottom: '1rem'}}>{error}</p>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} style={{background: 'var(--bg-dark)'}}/>
            </div>
            <div className="form-group">
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{background: 'var(--bg-dark)'}}/>
            </div>
            <button type="submit" className="submit-btn" style={{width: '100%'}}>LOG IN</button>
            <div style={{marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem'}}>
              <a href="#" style={{color: 'var(--text-muted)'}}>Forgot Password?</a>
              <br/><br/>
              <a href="#" style={{color: 'var(--text-main)'}}>New to Dev Space? Sign Up</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogInModal;
