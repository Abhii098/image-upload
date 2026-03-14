const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// Storage config
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: function(req, file, cb){
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Serve static files
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Upload route
app.post("/upload", upload.single("image"), (req, res) => {
  res.send("Image Uploaded Successfully");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});