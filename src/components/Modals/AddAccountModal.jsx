import React, { useState } from 'react';
import { X, UserPlus, Eye, EyeOff, ShieldCheck, Shield, Code } from 'lucide-react';

const AddAccountModal = ({ onClose, onAdd }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('developer');
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Username and password cannot be empty!');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters!');
      return;
    }
    onAdd({ username: username.trim(), password, role, name: `${username.trim()} (${role === 'admin' ? 'Admin' : role === 'moderator' ? 'Mod' : 'Dev'})` });
    setSuccess(`Account "${username}" created successfully!`);
    setError('');
    setUsername('');
    setPassword('');
    setRole('moderator');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ padding: '2rem', maxWidth: '480px', width: '100%' }}>
        <button className="close-btn" onClick={onClose}><X size={24} /></button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <UserPlus size={28} color="var(--accent-orange)" />
          <div>
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>ADD ACCOUNT</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', margin: 0 }}>Admin access only</p>
          </div>
        </div>

        {success && (
          <div style={{ background: 'rgba(0,255,163,0.1)', border: '1px solid var(--status-approved)', color: 'var(--status-approved)', padding: '0.75rem 1rem', borderRadius: 'var(--border-radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: '600' }}>
            ✅ {success}
          </div>
        )}

        {error && (
          <div style={{ background: 'rgba(255,71,87,0.1)', border: '1px solid #ff4757', color: '#ff4757', padding: '0.75rem 1rem', borderRadius: 'var(--border-radius-sm)', marginBottom: '1rem', fontSize: '0.85rem' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{ background: 'var(--bg-dark)' }}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ background: 'var(--bg-dark)', paddingRight: '3rem', width: '100%' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Role</label>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setRole('admin')}
                style={{
                  flex: 1, padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', cursor: 'pointer',
                  background: role === 'admin' ? 'rgba(255,123,0,0.15)' : 'var(--bg-dark)',
                  border: role === 'admin' ? '1px solid var(--accent-orange)' : '1px solid var(--border-color)',
                  color: role === 'admin' ? 'var(--accent-orange)' : 'var(--text-muted)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem'
                }}
              >
                <ShieldCheck size={22} />
                <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>ADMIN</span>
                <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>Full access + Delete</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('moderator')}
                style={{
                  flex: 1, padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', cursor: 'pointer',
                  background: role === 'moderator' ? 'rgba(0,212,255,0.1)' : 'var(--bg-dark)',
                  border: role === 'moderator' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                  color: role === 'moderator' ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem'
                }}
              >
                <Shield size={22} />
                <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>MODERATOR</span>
                <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>Approve / Deny only</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('developer')}
                style={{
                  flex: 1, padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', cursor: 'pointer',
                  background: role === 'developer' ? 'rgba(163,0,255,0.12)' : 'var(--bg-dark)',
                  border: role === 'developer' ? '1px solid var(--accent-purple)' : '1px solid var(--border-color)',
                  color: role === 'developer' ? 'var(--accent-purple)' : 'var(--text-muted)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem'
                }}
              >
                <Code size={22} />
                <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>DEVELOPER</span>
                <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>Submit projects only</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="submit-btn glass" style={{ flex: 1, border: '1px solid var(--border-color)' }}>
              CANCEL
            </button>
            <button type="submit" className="submit-btn" style={{ flex: 2, background: 'var(--accent-orange)', color: 'black', fontWeight: '700' }}>
              CREATE ACCOUNT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAccountModal;
