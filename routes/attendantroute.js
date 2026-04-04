const express = require("express");
const router = express.Router();
const {
  createAttendant,
  getAttendants,
  getAttendant,
  updateAttendant,
  deleteAttendant,
} = require("../controllers/attendantctrl");

// CRUD Routes
router.post("/", createAttendant);
router.get("/", getAttendants);
router.get("/:id", getAttendant);
router.put("/:id", updateAttendant);
router.delete("/:id", deleteAttendant);

module.exports = router;