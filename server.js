const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "_" + file.originalname
    );
  }
});

const upload = multer({ storage });

app.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    res.json({
      success: true,
      filename: req.file.filename
    });
  }
);

app.listen(
  process.env.PORT || 3000,
  () => {
    console.log("Server running");
  }
);