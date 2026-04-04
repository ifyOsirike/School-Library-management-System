const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      maxlength: [300, "Title cannot exceed 300 characters"],
    },

    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true, // ✅ keep this
      trim: true,
      uppercase: true,
      maxlength: [20, "ISBN cannot exceed 20 characters"],
    },

    authors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
      },
    ],

    status: {
      type: String,
      enum: ["IN", "OUT"],
      default: "IN",
    },

    borrowedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },

    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attendant",
      default: null,
    },

    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attendant",
      default: null,
    },

    returnDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ✅ Keep only useful index (NOT isbn again)
bookSchema.index({ status: 1, borrowedBy: 1 });

// ✅ Virtual: is book borrowed
bookSchema.virtual("isBorrowed").get(function () {
  return this.status === "OUT" && this.borrowedBy != null;
});

// ✅ Virtual: readable status
bookSchema.virtual("statusText").get(function () {
  return this.status === "IN" ? "Available" : "Borrowed";
});

module.exports = mongoose.model("Book", bookSchema);