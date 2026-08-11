import React, { useState, useEffect } from 'react';
import { User, Shield, Briefcase, Mail, Key, LayoutDashboard } from 'lucide-react';
import { API_URL } from '../../config';

const UserProfile = ({ currentUser }) => {
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    if (currentUser) {
      // Sadece bu kullanıcının projelerini çek ve say
      fetch(`${API_URL}/projects?userId=${currentUser.id}&role=developer`)
        .then(res => res.json())
        .then(data => {
          setProjectCount(data.length);
        })
        .catch(err => console.error(err));
    }
  }, [currentUser]);

  if (!currentUser) return <div className="main-panel"><p style={{color: 'var(--text-muted)'}}>Lütfen giriş yapın.</p></div>;

  return (
    <div className="main-panel">
      <div className="panel-header">
        <h2>USER PROFILE</h2>
        <p className="subtitle">ACCOUNT DETAILS AND STATISTICS</p>
      </div>

      <div style={{
        marginTop: '2rem',
        background: 'var(--bg-dark)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-md)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'var(--accent-purple)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'black',
            boxShadow: '0 0 20px var(--accent-purple-glow)'
          }}>
            <User size={40} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)', margin: '0 0 0.5rem 0' }}>{currentUser.name}</h3>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: currentUser.role === 'admin' ? 'rgba(255,123,0,0.1)' : currentUser.role === 'moderator' ? 'rgba(0,255,163,0.1)' : 'rgba(128,128,128,0.1)',
              color: currentUser.role === 'admin' ? 'var(--accent-orange)' : currentUser.role === 'moderator' ? 'var(--status-approved)' : 'var(--text-muted)',
              padding: '0.3rem 0.8rem',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.8rem',
              fontWeight: '700',
              textTransform: 'uppercase'
            }}>
              <Shield size={14} />
              {currentUser.role}
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label><Briefcase size={16} /> Account ID</label>
            <input type="text" readOnly value={currentUser.id} style={{ background: 'rgba(0,0,0,0.2)' }} />
          </div>
          <div className="form-group">
            <label><LayoutDashboard size={16} /> Total Submissions</label>
            <input type="text" readOnly value={projectCount + ' Projects'} style={{ background: 'rgba(0,0,0,0.2)' }} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserProfile;
