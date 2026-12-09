
const express = require("express");
const cors = require("cors");

const app = express();
app.disable("x-powered-by");

const allowedOrigins = new Set((process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean));

app.use(cors({
    origin: (origin, callback) => {
        callback(null, !origin || allowedOrigins.has(origin));
    }
}));
app.use(express.json());

app.use("/api/registrations", require("./routes/registrationRoutes"));

app.get("/", (req, res) => {
    res.send("Student Course Registration API is running!");
});

module.exports = app;
