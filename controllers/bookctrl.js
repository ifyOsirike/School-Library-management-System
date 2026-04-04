const Book = require("../models/booksmodel");
const Student = require("../models/studentmodel");
const Attendant = require("../models/attendantmodel");
const Author = require("../models/authormodel")

// Create Book
exports.createBook = async (req, res, next) => {
  try {
    const { title, isbn, authors } = req.body;
    if (!title || !isbn || !authors) {
      return res.status(400).json({ message: "Title, ISBN, and authors are required" });
    }
    const book = await Book.create({ title, isbn, authors });
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
};

// Get all books
exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.find()
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy")
      .populate("receivedBy");
    res.json(books);
  } catch (err) {
    next(err);
  }
};

// Get single book
exports.getBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy")
      .populate("receivedBy");
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

// Update book
exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

// Delete book
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// Borrow book
exports.borrowBook = async (req, res, next) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.status === "OUT") return res.status(400).json({ message: "Book is already borrowed" });

    book.status = "OUT";
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;

    await book.save();
    const populatedBook = await book.populate("authors borrowedBy issuedBy receivedBy");
    res.json(populatedBook);
  } catch (err) {
    next(err);
  }
};

// Return book
exports.returnBook = async (req, res, next) => {
  try {
    const { receivedBy } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.status === "IN") return res.status(400).json({ message: "Book is already in library" });

    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;
    book.receivedBy = receivedBy;

    await book.save();
    const populatedBook = await book.populate("authors borrowedBy issuedBy receivedBy");
    res.json(populatedBook);
  } catch (err) {
    next(err);
  }
};