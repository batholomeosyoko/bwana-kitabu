import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';

const Library = () => {
  const [purchases] = useState([]);
  const loading = false;
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="books-container">
      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo" onClick={() => navigate('/books')} style={{ cursor: 'pointer' }}>
          <img src="/src/assets/logo.png" alt="Bwana Kitabu" style={{ height: '100px', objectFit: 'contain' }} />
        </span>
        <div className="nav-links">
          <span>Hello, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="books-content">
        <h2 style={{ marginBottom: '24px' }}>My Library</h2>

        {/* Filter tabs */}
        <div className="library-tabs">
          <button className="library-tab active">All</button>
          <button className="library-tab">Reading</button>
          <button className="library-tab">Completed</button>
          <button className="library-tab">Bookmarks</button>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : purchases.length === 0 ? (
          <div className="library-empty">
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📚</div>
            <h3>Your library is empty</h3>
            <p>Books you purchase will appear here</p>
            <button
              className="buy-btn"
              style={{ marginTop: '20px', padding: '12px 28px' }}
              onClick={() => navigate('/books')}
            >
              Explore Books
            </button>
          </div>
        ) : (
          <div className="library-grid">
            {purchases.map((purchase) => (
              <div key={purchase.id} className="library-book-card">
                <div className="library-book-cover">📖</div>
                <div className="library-book-info">
                  <h4>{purchase.title}</h4>
                  <p>{purchase.author}</p>
                  <div className="library-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '30%' }}></div>
                    </div>
                    <span>30%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Library;