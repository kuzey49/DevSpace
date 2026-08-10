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
      </div>
      
      <div className="right-sidebar">
        <div className="side-panel">
          <h3 className="panel-title">SUBMISSION STATUS</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem'}}>
            <span style={{color: 'var(--status-pending)'}}>Pending</span>
            <span style={{color: 'var(--status-approved)'}}>Approved</span>
            <span style={{color: 'var(--status-review)'}}>Under Review</span>
          </div>
          <p style={{marginTop: '1.5rem', color: 'var(--text-muted)'}}>Progress: <span style={{color: status === 'Approved' ? 'var(--status-approved)' : status === 'Denied' ? '#ff4757' : 'var(--text-highlight)'}}>{status}</span></p>
        </div>
        
        {/* STAFF REVIEW PANEL */}
        <div className="side-panel" style={{border: '1px solid var(--accent-orange)'}}>
          <h3 className="panel-title" style={{color: 'var(--accent-orange)'}}>STAFF REVIEW PANEL</h3>
          <p style={{fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem'}}>Accessible only with high authority</p>
          
          <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap'}}>
            <button className="submit-btn" onClick={() => handleAction('Approved')} style={{padding: '0.5rem 1rem', background: 'var(--status-approved)', color: 'black', border: 'none'}}>APPROVE</button>
            <button className="submit-btn" onClick={() => handleAction('Denied')} style={{padding: '0.5rem 1rem', background: '#ff4757', color: 'white', border: 'none'}}>DENY</button>
            
            {currentUser?.role === 'admin' && (
              <button className="submit-btn" onClick={() => handleAction('Deleted')} style={{padding: '0.5rem 1rem', background: '#800000', color: 'white', border: 'none'}}>DELETE PROJECT</button>
            )}

            <button className="submit-btn glass" onClick={() => handleAction('Revision Requested')} style={{padding: '0.5rem 1rem', width: '100%', marginTop: '0.5rem', border: '1px solid var(--text-muted)'}}>REQUEST REVISION</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProDetail;
