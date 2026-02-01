const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/posters"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/announcements", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json", "utf8"));
  res.json(data);
});

app.post("/api/announcements", upload.single("poster"), (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json", "utf8"));

  data.push({
    title: req.body.title,
    message: req.body.message,
    priority: req.body.priority,
    dept: req.body.dept,
    year: req.body.year,
    poster: req.file ? `/posters/${req.file.filename}` : null
  });

  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
  res.json({ success: true });
});

app.listen(3000, () =>
  console.log("✅ Server running at http://localhost:3000")
);
