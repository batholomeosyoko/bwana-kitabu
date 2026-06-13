import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Admin = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', author: '', price: '', description: '' });
  const [message, setMessage] = useState('');
  const [uploadingId, setUploadingId] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const booksRes = await API.get('/books');
      setBooks(booksRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/books');
      return;
    }

    const loadBooks = async () => {
      await fetchData();
    };

    loadBooks();
  }, [navigate, user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await API.post('/books', form);
      setMessage('Book added successfully! ✅');
      setForm({ title: '', author: '', price: '', description: '' });
      fetchData();
    } catch {
      setMessage('Failed to add book ❌');
    }
  };

  const handleDeleteBook = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;
    try {
      await API.delete(`/books/${id}`);
      setMessage('Book deleted successfully! ✅');
      fetchData();
    } catch {
      setMessage('Failed to delete book ❌');
    }
  };

  const handleUploadPDF = async (e, bookId) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('pdf', file);

    setUploadingId(bookId);
    try {
      await API.post(`/books/${bookId}/upload-pdf`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('PDF uploaded successfully! ✅');
      fetchData();
    } catch {
      setMessage('Failed to upload PDF ❌');
    } finally {
      setUploadingId(null);
    }
  };

  const handleUploadCover = async (e, bookId) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('cover', file);

  try {
    await API.post(`/books/${bookId}/upload-cover`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setMessage('Cover uploaded successfully! ✅');
    fetchData();
  } catch {
    setMessage('Failed to upload cover ❌');
  }
};

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-container">
      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo" onClick={() => navigate('/books')} style={{ cursor: 'pointer' }}>
          <img src="/src/assets/logo.png" alt="Bwana Kitabu" style={{ height: '130px', objectFit: 'contain', borderRadius: '8px' }} />
        </span>
        <div className="nav-links">
          <span>👑 {user?.name}</span>
          <button onClick={() => navigate('/books')}>View Store</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="admin-content">
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div>
              <h3>{books.length}</h3>
              <p>Total Books</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div>
              <h3>TSh {books.reduce((sum, b) => sum + parseFloat(b.price), 0).toLocaleString()}</h3>
              <p>Total Value</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div>
              <h3>0</h3>
              <p>Total Sales</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div>
              <h3>1</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>

        <div className="admin-grid">
          {/* Add Book Form */}
          <div className="admin-card">
            <h2>➕ Add New Book</h2>
            {message && <div className="success-msg">{message}</div>}
            <form onSubmit={handleAddBook} className="admin-form">
              <input
                type="text"
                name="title"
                placeholder="Book Title"
                value={form.title}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="author"
                placeholder="Author Name"
                value={form.author}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="price"
                placeholder="Price (TSh)"
                value={form.price}
                onChange={handleChange}
                required
              />
              <textarea
                name="description"
                placeholder="Book Description"
                value={form.description}
                onChange={handleChange}
                rows={4}
              />
              <button type="submit">Add Book</button>
            </form>
          </div>

          {/* Books List */}
          <div className="admin-card">
            <h2>📋 Manage Books</h2>
            <div className="admin-books-list">
              {books.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No books yet.</p>
              ) : (
                books.map((book) => (
                  <div key={book.id} className="admin-book-item">
                    <div>
                      <h4>{book.title}</h4>
                      <p>by {book.author} — TSh {book.price}</p>
                      {/* PDF status */}
                      {book.file_path ? (
                        <span className="pdf-badge">✅ PDF uploaded</span>
                      ) : (
                        <span className="pdf-badge no-pdf">❌ No PDF</span>
                      )}
                    </div>
                    <div className="book-actions">
                      {/* Upload PDF */}
                      <label className="upload-btn">
                        {uploadingId === book.id ? 'Uploading...' : '📄 Upload PDF'}
                        <input
                          type="file"
                          accept=".pdf"
                          style={{ display: 'none' }}
                          onChange={(e) => handleUploadPDF(e, book.id)}
                        />
                      </label>
                      {/* Upload Cover */}
                        <label className="upload-btn">
                          🖼️ Cover
                        <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleUploadCover(e, book.id)}
                        />
                      </label>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteBook(book.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;