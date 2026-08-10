import React from 'react';
import ProjectSubmissionForm from '../Dashboard/ProjectSubmissionForm';
import './Dashboard.css';

const Dashboard = ({ currentUser }) => {
  return (
    <div className="dashboard-layout">
      <div className="center-column">
        <ProjectSubmissionForm currentUser={currentUser} />
      </div>
      
      <div className="right-sidebar">
        <div className="side-panel">
          <h3 className="panel-title">SUBMISSION STATUS</h3>
          <ul className="status-list">
            <li>
              <span className="status-item-num">1.</span> ProjectX 
              <span className="status-badge pending">(Pending)</span>
            </li>
            <li>
              <span className="status-item-num">2.</span> SiteY 
              <span className="status-badge approved">(Approved)</span>
            </li>
            <li>
              <span className="status-item-num">3.</span> BotZ 
              <span className="status-badge review">(Under Review)</span>
            </li>
          </ul>
        </div>
        
        <div className="side-panel rank-panel">
          <h3 className="panel-title">USER RANK</h3>
          <div className="rank-info">
            <div className="rank-text">
              <p className="rank-name">Dev Rank:</p>
              <p className="rank-level">Starship Commander</p>
              <p className="rank-tier">[Level S]</p>
            </div>
            <div className="rank-icon">
              <span>S</span>
            </div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{width: '75%'}}></div>
          </div>
          <div className="badges">
            <span className="badge-icon"></span>
            <span className="badge-icon"></span>
            <span className="badge-icon"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
