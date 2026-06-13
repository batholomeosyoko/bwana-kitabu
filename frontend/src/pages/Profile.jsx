import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';

const Profile = () => {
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
          <img src="/src/assets/logo.png" alt="Bwana Kitabu" style={{ height: '45px', objectFit: 'contain' }} />
        </span>
        <div className="nav-links">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="books-content">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2>{user?.name}</h2>
          <p>{user?.email}</p>
          {user?.role === 'admin' && (
            <span className="admin-badge">👑 Admin</span>
          )}
        </div>

        {/* Profile Stats */}
        <div className="profile-stats">
          <div className="profile-stat">
            <h3>0</h3>
            <p>Books Purchased</p>
          </div>
          <div className="profile-stat">
            <h3>0</h3>
            <p>Reading</p>
          </div>
          <div className="profile-stat">
            <h3>0</h3>
            <p>Completed</p>
          </div>
        </div>

        {/* Profile Menu */}
        <div className="profile-menu">
          {user?.role === 'admin' && (
            <button className="profile-menu-item" onClick={() => navigate('/admin')}>
              <span>👑</span>
              <span>Admin Dashboard</span>
              <span>→</span>
            </button>
          )}
          <button className="profile-menu-item" onClick={() => navigate('/library')}>
            <span>📚</span>
            <span>My Library</span>
            <span>→</span>
          </button>
          <button className="profile-menu-item" onClick={() => navigate('/books')}>
            <span>🏠</span>
            <span>Browse Books</span>
            <span>→</span>
          </button>
          <button className="profile-menu-item danger" onClick={handleLogout}>
            <span>🚪</span>
            <span>Logout</span>
            <span>→</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;