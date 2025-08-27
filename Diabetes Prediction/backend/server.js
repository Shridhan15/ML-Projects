const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(cors()); // Allow frontend requests

// Prediction API
app.post("/predict", (req, res) => {
    const python = spawn("python", [path.join(__dirname, "predict.py")]);

    python.stdin.write(JSON.stringify(req.body));
    python.stdin.end();

    let data = "";
    let error = "";

    python.stdout.on("data", (chunk) => {
        data += chunk.toString();
    });

    python.stderr.on("data", (chunk) => {
        error += chunk.toString();
    });

    python.on("close", () => {
        if (error) {
            console.error("Python error:", error);
            return res.status(500).json({ error: error });
        }
        try {
            const result = JSON.parse(data);
            res.json(result);
        } catch (err) {
            console.error("Error parsing Python output:", err);
            res.status(500).json({ error: "Prediction failed" });
        }
    });
});


app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
