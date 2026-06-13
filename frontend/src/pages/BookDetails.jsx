import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import PDFReader from '../components/PDFReader';

const BookDetails = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReader, setShowReader] = useState(false);
  const { id } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/books/${id}`);
        setBook(res.data);
      } catch (error) {
        console.error('Error fetching book:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!book) return <div className="loading">Book not found.</div>;

  return (
    <div className="books-container">
      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo" onClick={() => navigate('/books')} style={{ cursor: 'pointer' }}>
          <img src="/src/assets/logo.png" alt="Bwana Kitabu" style={{ height: '45px', objectFit: 'contain' }} />
        </span>
        <div className="nav-links">
          <span>Hello, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="book-details-container">
        {/* Back button */}
        <button className="back-btn" onClick={() => navigate('/books')}>
          ← Back to Books
        </button>

        <div className="book-details-card">
          {/* Book Cover */}
          <div className="book-details-cover">
            {book.cover_image ? (
            <img
              src={`http://localhost:5000/uploads/${book.cover_image}`}
              alt={book.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
            />
            ) : (
              <span style={{ fontSize: '80px' }}>📖</span>
           )}
          </div>

          {/* Book Info */}
          <div className="book-details-info">
            <h1>{book.title}</h1>
            <p className="book-details-author">by {book.author}</p>
            <p className="book-details-description">{book.description}</p>

            <div className="book-details-price">
              Free 🎉
            </div>

            <div className="book-details-actions">
              {book.file_path ? (
                <button className="read-btn" onClick={() => setShowReader(true)}>
                  📖 Read Now
                </button>
              ) : (
                <button className="read-btn disabled" disabled>
                  📄 PDF Not Available
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Reader Modal */}
      {showReader && (
        <PDFReader
          fileUrl={`http://localhost:5000/uploads/${book.file_path}`}
          onClose={() => setShowReader(false)}
        />
      )}
    </div>
  );
};

export default BookDetails;