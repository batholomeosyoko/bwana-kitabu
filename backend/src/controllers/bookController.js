const db = require('../config/db');

// Get all books
const getAllBooks = async (req, res) => {
  try {
    const [books] = await db.query('SELECT * FROM books');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Get single book by id
const getBookById = async (req, res) => {
  const { id } = req.params;
  try {
    const [books] = await db.query(
      'SELECT * FROM books WHERE id = ?', [id]
    );

    if (books.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(books[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Add new book
const addBook = async (req, res) => {
  const { title, author, price, description } = req.body;

  try {
    await db.query(
      'INSERT INTO books (title, author, price, description) VALUES (?, ?, ?, ?)',
      [title, author, price, description]
    );

    res.status(201).json({ message: 'Book added successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Delete book
const deleteBook = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query('DELETE FROM books WHERE id = ?', [id]);
    res.json({ message: 'Book deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

const upload = require('../config/upload');

// Upload PDF for a book
const uploadPDF = async (req, res) => {
  const { id } = req.params;

  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.filename;

    await db.query(
      'UPDATE books SET file_path = ? WHERE id = ?',
      [filePath, id]
    );

    res.json({ message: 'PDF uploaded successfully!', filePath });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Upload cover image for a book
const uploadCover = async (req, res) => {
  const { id } = req.params;

  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.filename;

    await db.query(
      'UPDATE books SET cover_image = ? WHERE id = ?',
      [filePath, id]
    );

    res.json({ message: 'Cover uploaded successfully!', filePath });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = { getAllBooks, getBookById, addBook, deleteBook, uploadPDF, uploadCover };