const express = require("express");
const router = express.Router();

const {
  createNote,
  getNotes,
  deleteNote
} = require("../controllers/noteController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createNote);

router.get("/", authMiddleware, getNotes);

router.delete("/:id", authMiddleware, deleteNote);

module.exports = router;