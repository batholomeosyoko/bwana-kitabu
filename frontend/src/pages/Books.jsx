import BottomNav from '../components/BottomNav';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const categories = ['All', 'Novels', 'Education', 'Politics', 'Business', 'History', 'Lifestyle'];

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const res = await API.get('/books');
        setBooks(res.data);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="books-container">
      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo" onClick={() => navigate('/books')} style={{ cursor: 'pointer' }}>
  <img src="/src/assets/logo.png" alt="Bwana Kitabu" style={{ height: '130px', objectFit: 'contain', borderRadius: '8px' }} />
</span>
        <div className="nav-links">
          <span>Hello, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="books-content">
        {/* Hero Section */}
        <div className="hero-section">
          <div>
            <h1>Knowledge is Power</h1>
            <p>Thousands of books. Endless knowledge.</p>
            <button className="hero-btn">Explore Books</button>
          </div>
          <div style={{ fontSize: '80px' }}>📚</div>
        </div>

        {/* Search Bar */}
        <div className="books-header">
          <h2>Available Books</h2>
          <div className="search-bar">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search books, authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="categories-section">
          <h3>Categories</h3>
          <div className="categories-grid">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="loading">Loading books...</div>
        ) : filteredBooks.length === 0 ? (
          <div className="empty-state">
            <p>No books found.</p>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map((book) => (
              <div key={book.id} className="book-card" onClick={() => navigate(`/books/${book.id}`)}>
                <div className="book-cover">
                  {book.cover_image ? (
                  <img
                      src={`http://localhost:5000/uploads/${book.cover_image}`}
                      alt={book.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
                     />
                  ) : (
                  <span style={{ fontSize: '52px' }}>📖</span>
               )}
                </div>
                <h3>{book.title}</h3>
                <p className="author">by {book.author}</p>
                <p className="description">{book.description}</p>
                <div className="book-footer">
                  <span className="price free-badge">🎉 Free</span>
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

export default Books;