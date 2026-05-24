const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let notes = [
    {
        id: 1,
        title: "First Note",
        content: "This is my first note"
    }
];

app.get("/", (req, res) => {
    res.send("Backend server is running");
});

app.get("/api/notes", (req, res) => {
    res.json(notes);
});

app.post("/api/notes", (req, res) => {

    const newNote = {
        id: notes.length + 1,
        title: req.body.title,
        content: req.body.content,
    createdAt: new Date()
    };
    notes.push(newNote);

    res.json(newNote);
});

app.delete("/api/notes/:id", (req, res) => {

    const noteId = parseInt(req.params.id);

    notes = notes.filter(note => note.id !== noteId);

    res.json({
        message: "Note deleted successfully"
    });

});

app.put("/api/notes/:id", (req, res) => {

    const noteId = parseInt(req.params.id);

    const note = notes.find(note => note.id === noteId);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    res.json({
        message: "Note updated successfully",
        note: note
    });

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});