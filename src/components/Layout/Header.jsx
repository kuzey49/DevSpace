import React from 'react';
import { Search, Bell, User as UserIcon } from 'lucide-react';
import './Header.css';

const Header = ({ onLoginClick, currentUser }) => {
  return (
    <header className="header">
      <div className="header-title">
        <h2>WEB & BOT SOLUTIONS DASHBOARD <span className="welcome-text">| Welcome, {currentUser ? currentUser.name : 'Commander'}!</span></h2>
      </div>
      
      <div className="header-actions">
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <Search size={18} className="search-icon" />
        </div>
        
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-profile">
          <button className="auth-btn login-btn" onClick={onLoginClick}>Log In</button>
          <div className="avatar">
            <UserIcon size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
