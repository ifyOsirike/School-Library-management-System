const mongoose = require("mongoose");
const LibraryAttendant = require("../models/attendantmodel");

// Helper: Validate ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create Attendant
exports.createAttendant = async (req, res, next) => {
  try {
    const { name, staffId } = req.body;

    // Input validation
    if (!name || !staffId) {
      return res.status(400).json({ message: "Name and Staff ID are required" });
    }

    const attendant = await LibraryAttendant.create({ name, staffId });
    res.status(201).json(attendant);
  } catch (err) {
    // Handle duplicate staffId
    if (err.code === 11000) {
      return res.status(400).json({ message: "Staff ID must be unique" });
    }
    next(err);
  }
};

// Get All Attendants
exports.getAttendants = async (req, res, next) => {
  try {
    const attendants = await LibraryAttendant.find({ isActive: true });
    res.json(attendants);
  } catch (err) {
    next(err);
  }
};

// Get Single Attendant
exports.getAttendant = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid Attendant ID" });

    const attendant = await LibraryAttendant.findById(id);
    if (!attendant || !attendant.isActive) {
      return res.status(404).json({ message: "Attendant not found" });
    }
    res.json(attendant);
  } catch (err) {
    next(err);
  }
};

// Update Attendant
exports.updateAttendant = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid Attendant ID" });

    const { name, staffId } = req.body;
    if (!name && !staffId) return res.status(400).json({ message: "Nothing to update" });

    const attendant = await LibraryAttendant.findByIdAndUpdate(
      id,
      { name, staffId },
      { new: true, runValidators: true }
    );

    if (!attendant || !attendant.isActive) {
      return res.status(404).json({ message: "Attendant not found" });
    }
    res.json(attendant);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Staff ID must be unique" });
    }
    next(err);
  }
};

// Delete Attendant (Soft Delete)
exports.deleteAttendant = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid Attendant ID" });

    const attendant = await LibraryAttendant.findByIdAndUpdate(id, { isActive: false }, { new: true });

    if (!attendant) return res.status(404).json({ message: "Attendant not found" });

    res.json({ message: "Attendant deleted successfully (soft delete)" });
  } catch (err) {
    next(err);
  }
};