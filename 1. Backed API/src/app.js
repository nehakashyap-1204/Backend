const express = require("express"); //imports the Express.js framework

const app = express(); //creates an app/server instance
app.use(express.json()); //middleware to parse incoming JSON data from requests

const notes = [];

/* POST /notes */
// title, description
app.post("/notes", (req, res) => {
  console.log(req.body);
  notes.push(req.body);

  res.status(201).json({
    message: "note created successfully",
  });
});

app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;

  notes.splice(index, 1);

  res.status(200).json({
    message: "note deleted successfully",
  });
});

app.patch("/notes/:idx", (req, res) => {
  const index = req.params.idx;
  const { title, description } = req.body;

  if (!notes[index]) {
    return res.status(404).json({
      message: "Note not found",
    });
  }
  notes[index].title = title || notes[index].title;
  notes[index].description = description || notes[index].description;

  res.status(200).json({
    message: "note updated successfully",
  });
});

module.exports = app;
