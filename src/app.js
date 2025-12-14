const express = require("express");
const path = require("path");

const logger = require("./middleware/logger");
const animalsRoutes = require("./routes/animalsRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // чтобы form-data поля корректно приходили как строки

// middleware
app.use(logger);

app.use(express.static(path.join(__dirname, "..", "public")));
app.use("/images", express.static(path.join(__dirname, "images")));

// routes
app.use("/api/animals", animalsRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

module.exports = app;
