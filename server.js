const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const app = express();


app.use(cors());
app.use("/files", express.static("uploads"));

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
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
    console.log("Received:", req.file.filename);

    res.json({
      success: true,
      file: req.file.filename
    });
  }
);

app.get("/", (req, res) => {
  res.send("Upload server running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});