const Note = require("../models/Note");

// Create note
exports.createNote = async (req, res) => {

  const note = await Note.create({
    userId: req.userId,
    title: req.body.title,
    content: req.body.content
  });

  res.json(note);

};


// Get notes
exports.getNotes = async (req, res) => {

  const notes = await Note.find({ userId: req.userId });

  res.json(notes);

};


// Delete note
exports.deleteNote = async (req, res) => {

  await Note.findByIdAndDelete(req.params.id);

  res.json({ message: "Note deleted" });

};