import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = ({ onShowSearch }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>MicroBlog</h1>
        {user && (
          <div className="navbar-right">
            <button 
              onClick={onShowSearch}
              className="btn btn-secondary btn-sm"
            >
              Search Users
            </button>
            <span>Welcome, @{user.username}!</span>
            <button onClick={logout} className="btn btn-sm">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;