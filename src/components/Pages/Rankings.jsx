import React from 'react';

const Rankings = () => {
  const mockUsers = [
    { rank: 1, name: 'DevUser1', level: 5, points: 480, medal: '🥇' },
    { rank: 2, name: 'DevUser2', level: 4, points: 350, medal: '🥈' },
    { rank: 3, name: 'Bot2', level: 4, points: 220, medal: '🥉' },
    { rank: 4, name: 'Commander', level: 4, points: 175, medal: '' },
    { rank: 5, name: 'Manoaudi', level: 3, points: 120, medal: '' },
  ];

  return (
    <div className="main-panel" style={{display: 'flex', gap: '2rem'}}>
      <div style={{flex: 1}}>
        <h2 style={{marginBottom: '2rem'}}>DEV RANKINGS</h2>
        <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{color: 'var(--text-muted)', borderBottom: '1px solid var(--border-color)'}}>
              <th style={{padding: '1rem'}}>Rank</th>
              <th style={{padding: '1rem'}}>Username</th>
              <th style={{padding: '1rem'}}>Level</th>
              <th style={{padding: '1rem'}}>Points</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.rank} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding: '1rem', color: user.rank <= 3 ? 'var(--status-pending)' : 'var(--text-main)'}}>
                  {user.medal} {user.rank}
                </td>
                <td style={{padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <div style={{width: 24, height: 24, borderRadius: '50%', background: 'var(--bg-panel-light)'}}></div>
                  {user.name}
                </td>
                <td style={{padding: '1rem'}}>{user.level}</td>
                <td style={{padding: '1rem'}}>{user.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="side-panel" style={{width: '300px', height: 'fit-content'}}>
        <h3 className="panel-title">YOUR USER RANK</h3>
        <div className="rank-info" style={{marginTop: '1rem'}}>
          <div className="rank-text">
            <p className="rank-name">Dev Rank:</p>
            <p className="rank-level">Starship Commander</p>
            <p className="rank-tier" style={{color: 'var(--status-review)'}}>Progress: Under Review</p>
          </div>
          <div className="rank-icon">
            <span>S</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rankings;
