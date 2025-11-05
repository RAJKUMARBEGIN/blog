import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Feed from './components/Feed';
import UserSearch from './components/UserSearch';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [showLogin, setShowLogin] = useState(true);
  const [showSearch, setShowSearch] = useState(false);

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container">
        {showLogin ? (
          <Login onToggleForm={() => setShowLogin(false)} />
        ) : (
          <Register onToggleForm={() => setShowLogin(true)} />
        )}
      </div>
    );
  }

  return (
    <>
      <Navbar onShowSearch={() => setShowSearch(!showSearch)} />
      <div className="container">
        {showSearch && (
          <UserSearch onClose={() => setShowSearch(false)} />
        )}
        <Feed />
      </div>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;