import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard({ user, onLogout, children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div>
      <header className="app-header">
        <h1>🏥 Hospital Paging System</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}</span>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </header>
      <nav className="main-nav">
        <Link to="/">Send Page</Link>
        <Link to="/staff">Staff Directory</Link>
      </nav>
      <main>
        {children}
      </main>
    </div>
  );
}

export default Dashboard;