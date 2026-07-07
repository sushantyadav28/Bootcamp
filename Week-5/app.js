const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON
app.use(express.json());

// GET Route
app.get("/", (req, res) => {
    res.send("Welcome to Express!");
});

// POST Route
app.post("/student", (req, res) => {
    console.log(req.body);
    res.json({
        message: "Student received successfully",
        data: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});