const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());

// Upload folder
const uploadsDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve uploaded files publicly
app.use("/files", express.static(uploadsDir));

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },

  filename: (req, file, cb) => {
    cb(
      null,
      `${Date.now()}_${file.originalname}`
    );
  }
});

const upload = multer({ storage });

// Upload endpoint
app.post("/upload", upload.single("file"), (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const fileUrl =
      `${req.protocol}://${req.get("host")}/files/${req.file.filename}`;

    console.log("Received:", req.file.filename);

    return res.status(200).json({
      success: true,
      file: req.file.filename,
      url: fileUrl,
      uploadedAt: Date.now()
    });

  } catch (err) {

    console.error("Upload Error:", err);

    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Upload Server",
    status: "Online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});