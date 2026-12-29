const express = require('express');
const books = require('../controllers/bookController');

const router = express.Router();

router.route('/').get(books.getBooks).post(books.createBook);
router.route('/:id').get(books.getBook).put(books.updateBook).delete(books.deleteBook);

module.exports = router;
