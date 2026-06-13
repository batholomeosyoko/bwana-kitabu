const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, addBook, deleteBook, uploadPDF, uploadCover } = require('../controllers/bookController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../config/upload');

// Public routes (no login required)
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Protected routes (login required)
router.post('/', protect, addBook);
router.delete('/:id', protect, deleteBook);

// PDF upload route
router.post('/:id/upload-pdf', protect, upload.single('pdf'), uploadPDF);

// Cover image upload route
router.post('/:id/upload-cover', protect, upload.single('cover'), uploadCover);

module.exports = router;