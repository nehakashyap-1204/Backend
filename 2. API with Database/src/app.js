import express from "express";
import noteModel from "./models/note.model.js";

const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body; //{title, description}
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "Note created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find(); //[]

  /*
    find => [{}, {}] or []
    findOne => {} or null
  */

  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    messgae: "Note deleted successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const title = req.body.title;
  const description = req.body.description;

  await noteModel.findOneAndUpdate(
    { _id: id },
    {
      title: title,
      description: description,
    }
  );

  res.status(200).json({
    messgae: "Note updated successfully",
  });
});
export default app;
