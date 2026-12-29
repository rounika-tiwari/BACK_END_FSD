const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
  res.json(await Book.find());
};

exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

exports.createBook = async (req, res) => {
  res.status(201).json(await Book.create(req.body || {}));
};

exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body || {}, {
    returnDocument: 'after',
    runValidators: true
  });
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

exports.deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json({ message: 'Book deleted successfully' });
};
