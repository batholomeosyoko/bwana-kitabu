import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useAuth } from '../context/AuthContext';

const categories = [
  { name: 'Education', icon: '🎓', count: 1245, color: '#4f46e5' },
  { name: 'Politics', icon: '🏛️', count: 532, color: '#7c3aed' },
  { name: 'Lifestyle', icon: '🌿', count: 876, color: '#059669' },
  { name: 'Business', icon: '💼', count: 1290, color: '#d97706' },
  { name: 'Health', icon: '❤️', count: 645, color: '#dc2626' },
  { name: 'Technology', icon: '💻', count: 932, color: '#0891b2' },
  { name: 'History', icon: '📜', count: 432, color: '#92400e' },
  { name: 'Novels', icon: '📚', count: 1532, color: '#7c3aed' },
];

const Categories = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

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
        <h2 style={{ marginBottom: '24px' }}>Categories</h2>

        <div className="categories-big-grid">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="category-big-card"
              style={{ background: cat.color }}
              onClick={() => navigate(`/books?category=${cat.name}`)}
            >
              <span className="category-big-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.count.toLocaleString()} books</p>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Categories;