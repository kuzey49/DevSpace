import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, FolderGit2, Trophy, User, LogOut, Cpu, UserPlus, ShieldAlert } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ currentUser, onAddAccountClick }) => {
  return (
    <aside className="sidebar">
      <div className="logo-container">
        <Cpu className="logo-icon" size={32} color="var(--text-muted)" />
        <h1 className="logo-text">DEV SPACE</h1>
      </div>
      
      <nav className="nav-menu">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={20} />
          <span>DASHBOARD<br/><small>A.I. V.0</small></span>
        </NavLink>
        
        <NavLink to="/project-submissions" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={20} />
          <span>PROJECT SUBMISSIONS</span>
        </NavLink>
        
        <NavLink to="/my-projects" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FolderGit2 size={20} />
          <span>MY PROJECTS</span>
        </NavLink>
        
        <NavLink to="/rankings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Trophy size={20} />
          <span>RANKINGS</span>
        </NavLink>
        
        <NavLink to="/profile" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <User size={20} />
          <span>USER PROFILE</span>
        </NavLink>

        {currentUser?.role === 'admin' && (
          <>
            <NavLink to="/admin-alerts" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} style={{ marginTop: '1rem', borderLeftColor: '#ff4757' }}>
              <ShieldAlert size={20} color="#ff4757" />
              <span style={{ color: '#ff4757' }}>LOGIN ALERTS</span>
            </NavLink>
            <div
            className="nav-item"
            onClick={onAddAccountClick}
            style={{ borderLeftColor: 'var(--accent-orange)', marginTop: '1rem', background: 'rgba(255, 123, 0, 0.05)', cursor: 'pointer' }}
          >
            <UserPlus size={20} color="var(--accent-orange)" />
            <span style={{ color: 'var(--accent-orange)' }}>ADD ACCOUNT</span>
          </div>
          </>
        )}
      </nav>
      
      <div className="sidebar-footer">
        <div className="nav-item logout">
          <LogOut size={20} />
          <span>LOGOUT</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
