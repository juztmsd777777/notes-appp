const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.get('/' ,(req,res) =>{
    res.send("hello from the server");
})

let notes =[];
app.post("/notes" ,(req,res) =>{
    const title= req.body.title;
    const desp=req.body.description;

    notes.push({
        title: title,
        description: desp
    });
    console.log(notes);
    res.json({
        message: "note added successfully",
        notes: notes
    })
});


app.get("/notes", (req,res) =>{
    res.json(notes);
});


app.delete("/notes/:index", (req,res) =>{
    const index = Number(req.params.index);

    if (index >= 0 && index < notes.length) {
        notes.splice(index, 1);
        res.json({
            message: "Note deleted successfully",
            notes: notes
        });
    } else {
        res.status(400).json({
            message: "Invalid note index"
        });
    }
})

app.listen(3000, () =>{
    console.log("app is running on port 3000");
})