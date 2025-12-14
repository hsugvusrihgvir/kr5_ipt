const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const router = express.Router();

const {
    getAnimals,
    getAnimalById,
    createAnimal,
    createAnimalUpload
} = require("../controllers/animalsController");

const imagesDir = path.join(__dirname, "..", "images");
fs.mkdirSync(imagesDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, imagesDir),
    filename: (req, file, cb) => {
        const safeBase = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname || "").toLowerCase();
        cb(null, `${safeBase}${ext || ""}`);
    }
});

function fileFilter(req, file, cb) {
    const ok = ["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.mimetype);
    if (!ok) return cb(new Error("Можно загружать только изображения (png/jpg/webp/gif)"), false);
    cb(null, true);
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
});

// GET /api/animals
router.get("/", getAnimals);

// POST /api/animals/upload
router.post("/upload", upload.single("image"), createAnimalUpload);

// GET /api/animals/:id
router.get("/:id", getAnimalById);

// POST /api/animals
router.post("/", createAnimal);


router.use((err, req, res, next) => {
    if (!err) return next();
    res.status(400).json({ error: err.message || "Upload error" });
});

module.exports = router;
