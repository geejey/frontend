// frontend/src/components/common/Header.jsx
import React from 'react';
import Button from './Button';
import '../../styles/components/Header.css';

const Header = ({ user, onLogout }) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>🏪 Petrol Station Dashboard</h1>
        <span className="system-status">
          <span className="status-dot"></span>
          System Online
        </span>
      </div>
      
      <div className="header-right">
        <div className="user-info">
          <div className="user-avatar">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <span className="user-name">Welcome, {user.username}</span>
            <span className="user-role">{user.role}</span>
          </div>
        </div>
        
        <Button 
          variant="danger" 
          size="small"
          onClick={onLogout}
          icon="🚪"
        >
          Logout
        </Button>
      </div>
    </header>
  );
};

export default Header;