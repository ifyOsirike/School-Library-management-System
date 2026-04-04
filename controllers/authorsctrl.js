const mongoose = require("mongoose");
const Author = require("../models/authormodel");
const Book = require("../models/booksmodel"); // Remove if no related model

// Helper: Validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create Author
exports.createAuthor = async (req, res, next) => {
  try {
    const { name, bio } = req.body;

    if (!name?.trim() || !bio?.trim()) {
      return res.status(400).json({ message: "Name and bio are required" });
    }

    const author = await Author.create({ name: name.trim(), bio: bio.trim() });
    res.status(201).json(author);
  } catch (err) {
    next(err);
  }
};

// Get All Authors
exports.getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find();
    res.json(authors);
  } catch (err) {
    next(err);
  }
};

// Get Single Author
exports.getAuthor = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid author ID format" });
    }

    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });

    res.json(author);
  } catch (err) {
    next(err);
  }
};

// Update Author
exports.updateAuthor = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid author ID format" });
    }

    const { name, bio } = req.body;

    if (!name?.trim() && !bio?.trim()) {
      return res.status(400).json({ message: "At least one field (name or bio) is required" });
    }

    // Whitelist only allowed fields
    const updates = {};
    if (name?.trim()) updates.name = name.trim();
    if (bio?.trim()) updates.bio = bio.trim();

    const author = await Author.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!author) return res.status(404).json({ message: "Author not found" });

    res.json(author);
  } catch (err) {
    next(err);
  }
};

// Delete Author
exports.deleteAuthor = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid author ID format" });
    }

    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });

    // Cascade delete related books — remove if not applicable
    await Book.deleteMany({ author: req.params.id });

    res.json({ message: "Author deleted successfully" });
  } catch (err) {
    next(err);
  }
};