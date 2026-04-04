const mongoose = require("mongoose");

const attendantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Attendant name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    staffId: {
      type: String,
      required: [true, "Staff ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: [20, "Staff ID cannot exceed 20 characters"],
      match: [/^LIB-\d{4}$/, "Staff ID must be in format LIB-XXXX"],
    },
    isActive: {
      type: Boolean,
      default: true, // soft delete support
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for display name
attendantSchema.virtual("displayName").get(function () {
  return `${this.name} (${this.staffId})`;
});

module.exports = mongoose.model("Attendant", attendantSchema);