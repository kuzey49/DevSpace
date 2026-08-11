import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';

const ProDetail = ({ currentUser }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const incomingProject = location.state?.project;

  const [status, setStatus] = useState(incomingProject?.status || 'Under Review');
  const [notification, setNotification] = useState('');

  const handleAction = async (newStatus) => {
    if (!incomingProject) return;
    
    // For Deleted status, you might want to call DELETE endpoint instead,
    // but updating status to 'Deleted' works too. Let's stick to update for now.
    
    try {
      const response = await fetch(`${API_URL}/projects/${incomingProject._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          actionBy: currentUser?.name || 'Admin'
        })
      });
      
      if (response.ok) {
        setStatus(newStatus);
        setNotification(`Action: Project marked as ${newStatus}!`);
        setTimeout(() => {
          navigate('/my-projects', {
            state: {
              projectStatus: newStatus,
              actionBy: currentUser?.name || 'Admin'
            }
          });
        }, 1500);
      }
    } catch (error) {
      setNotification('Error updating project status');
    }
  };

  return (
    <div className="dashboard-layout">
      <div className="center-column">
        {notification && (
          <div style={{
            background: status === 'Approved' ? 'var(--status-approved)' : status === 'Denied' ? '#ff4757' : 'var(--accent-orange)',
            color: 'black',
            padding: '1rem',
            borderRadius: 'var(--border-radius-sm)',
            marginBottom: '1rem',
            fontWeight: '600'
          }}>
            {notification}
          </div>
        )}
        <div className="main-panel">
          <div className="panel-header">
            <h2>PROJECT DETAIL VIEW (Entry #{incomingProject?._id?.slice(-5) || '452'})</h2>
          </div>

          <div className="form-group">
            <label>{incomingProject?.type === 'web' ? 'Website Link (URL)' : 'Discord Bot Client ID'}</label>
            <input type="text" readOnly value={incomingProject?.link || 'https://dev-bot-client.xyz'} />
          </div>
          
          <div className="form-group">
            <label>Discord Bot Client ID</label>
            <input type="text" readOnly value={incomingProject?.type === 'bot' ? incomingProject.link : '123456789012345678'} />
          </div>

          <div className="form-group">
            <label>Project Description</label>
            <textarea rows="4" readOnly value={incomingProject?.description || 'A fully functional space-themed moderation bot for large communities.'}></textarea>
          </div>
          
          <div className="form-group">
            <label>Client Message (USD)</label>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <span>Price</span>
              <input type="text" readOnly value="$50.00" style={{width: '150px'}} />
            </div>
          </div>
        </div>
        
        {/* Only show the review panel for admins and moderators */}
        {(currentUser?.role === 'admin' || currentUser?.role === 'moderator') && (
          <div className="right-sidebar">
            <div className="side-panel">
              <h3 className="panel-title">SUBMISSION STATUS</h3>
              <ul className="status-list" style={{ marginTop: '1rem' }}>
                <li style={{ padding: '0.8rem', background: 'var(--bg-dark)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Progress:</span>
                  <span style={{ color: status === 'Approved' ? 'var(--status-approved)' : status === 'Denied' ? '#ff4757' : 'var(--text-main)', fontWeight: '700' }}>{status}</span>
                </li>
              </ul>
            </div>
            
            <div className="side-panel review-panel">
              <h3 className="panel-title">STAFF REVIEW PANEL</h3>
              <p className="subtitle" style={{marginBottom: '1rem'}}>Accessible only with high authority</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <button className="submit-btn" style={{ background: 'var(--status-approved)', color: 'black' }} onClick={() => handleAction('Approved')}>APPROVE</button>
                <button className="submit-btn" style={{ background: '#ff4757' }} onClick={() => handleAction('Denied')}>DENY</button>
              </div>
              
              <button className="submit-btn" style={{ background: '#800000', width: '100%', marginBottom: '1rem' }} onClick={() => handleAction('Deleted')}>DELETE PROJECT</button>
              
              <button className="submit-btn glass" style={{ border: '1px solid var(--border-color)', width: '100%' }} onClick={() => handleAction('Revision Requested')}>REQUEST REVISION</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProDetail;
