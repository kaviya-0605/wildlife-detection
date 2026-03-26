// require("dotenv").config();
// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");

// const app = express();
// app.use(require("cors")());
// app.use(express.json());

// // MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"));

// // Schema
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now }
// });

// // Cloudinary config
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET
// });

// // Multer
// const upload = multer({ dest: "uploads/" });

// // Upload API
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     const filePath = req.file.path;

//     // Upload to Cloudinary
//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video"
//     });

//     // Save to MongoDB
//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant"
//     });

//     // delete local file
//     fs.unlinkSync(filePath);

//     res.json(saved);

//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Error");
//   }
// });

// // Get clips
// app.get("/clips", async (req, res) => {
//   const data = await Clip.find().sort({ createdAt: -1 });
//   res.json(data);
// });

// app.listen(5000, () => console.log("Server running"));











// require("dotenv").config();

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// /* ================== MongoDB ================== */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB Connected Successfully");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB Connection Error:", err.message);
//   });

// /* ================== Schema ================== */
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now },
// });

// /* ================== Cloudinary ================== */
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });

// /* ================== Multer ================== */
// const upload = multer({ dest: "uploads/" });

// /* ================== Upload API ================== */
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     const filePath = req.file.path;

//     console.log("📤 Uploading video to Cloudinary...");

//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video",
//       format: "mp4",
//     });

//     console.log("✅ Uploaded to Cloudinary:", result.secure_url);

//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant",
//     });

//     console.log("💾 Saved to MongoDB");

//     fs.unlinkSync(filePath);

//     res.json(saved);
//   } catch (err) {
//     console.error("❌ Upload Error:", err);
//     res.status(500).json({ error: "Upload failed" });
//   }
// });

// /* ================== Get Clips ================== */
// app.get("/clips", async (req, res) => {
//   try {
//     const data = await Clip.find().sort({ createdAt: -1 });
//     res.json(data);
//   } catch (err) {
//     console.error("❌ Fetch Error:", err);
//     res.status(500).json({ error: "Failed to fetch clips" });
//   }
// });

// /* ================== Server ================== */
// app.listen(5000, () => {
//   console.log("🚀 Server running at http://localhost:5000");
// });




/////////////////////




// require("dotenv").config();

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");

// const app = express();
// const server = http.createServer(app);

// // 🔥 SOCKET SETUP
// const io = new Server(server, {
//   cors: { origin: "*" }
// });

// io.on("connection", (socket) => {
//   console.log("🔌 Client connected");
// });

// app.use(cors());
// app.use(express.json());

// /* ================== MongoDB ================== */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ Mongo Error:", err.message));

// /* ================== Schema ================== */
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now },
// });

// /* ================== Cloudinary ================== */
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });

// /* ================== Multer ================== */
// const upload = multer({ dest: "uploads/" });

// /* ================== ALERT FUNCTION ================== */
// function sendAlert() {
//   io.emit("elephantAlert", {
//     message: "🚨 DANGER!! Elephant Detected"
//   });
// }

// /* ================== Upload API ================== */
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     const filePath = req.file.path;

//     console.log("📤 Uploading to Cloudinary...");

//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video",
//       format: "mp4",
//     });

//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant",
//     });

//     fs.unlinkSync(filePath);

//     // 🔥 SEND ALERT WHEN STORED
//     sendAlert();

//     res.json(saved);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Error");
//   }
// });

// /* ================== ALERT API ================== */
// app.get("/alert", (req, res) => {
//   sendAlert();
//   res.send("Alert triggered");
// });

// /* ================== GET CLIPS ================== */
// app.get("/clips", async (req, res) => {
//   const data = await Clip.find().sort({ createdAt: -1 });
//   res.json(data);
// });

// /* ================== START SERVER ================== */
// server.listen(5000, () => {
//   console.log("🚀 Server running with WebSocket on http://localhost:5000");
// });










// require("dotenv").config();

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");

// const app = express();
// const server = http.createServer(app);

// /* ================== SOCKET ================== */
// const io = new Server(server, {
//   cors: { origin: "*" }
// });

// io.on("connection", (socket) => {
//   console.log("🔌 Client connected");
// });

// app.use(cors());
// app.use(express.json());

// /* ================== MongoDB ================== */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ Mongo Error:", err.message));

// /* ================== SCHEMAS ================== */

// // 🔹 Existing Clip Schema (UNCHANGED)
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now },
// });

// // 🔹 NEW Detection Schema (from hardware)
// const Detection = mongoose.model("Detection", {
//   animal: String,
//   confidence: Number,
//   time: { type: Date, default: Date.now }
// });

// /* ================== CLOUDINARY ================== */
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });

// /* ================== MULTER ================== */
// const upload = multer({ dest: "uploads/" });

// /* ================== ALERT FUNCTION ================== */
// function sendAlert() {
//   io.emit("elephantAlert", {
//     message: "🚨 DANGER!! Elephant Detected"
//   });
// }

// /* ================== EXISTING ROUTES ================== */

// // ✅ Upload API (UNCHANGED)
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     const filePath = req.file.path;

//     console.log("📤 Uploading to Cloudinary...");

//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video",
//       format: "mp4",
//     });

//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant",
//     });

//     fs.unlinkSync(filePath);

//     sendAlert();

//     res.json(saved);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Error");
//   }
// });

// // ✅ Manual alert
// app.get("/alert", (req, res) => {
//   sendAlert();
//   res.send("Alert triggered");
// });

// // ✅ Get clips
// app.get("/clips", async (req, res) => {
//   const data = await Clip.find().sort({ createdAt: -1 });
//   res.json(data);
// });

// /* ================== NEW HARDWARE ROUTES ================== */

// // 🔥 POST from Raspberry Pi
// app.post("/detect", async (req, res) => {
//   try {
//     const data = await Detection.create(req.body);

//     // Optional: trigger alert only if elephant
//     if (req.body.animal === "Elephant") {
//       sendAlert();
//     }

//     res.send("Saved");
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // 🔥 GET detections for dashboard
// app.get("/detections", async (req, res) => {
//   const data = await Detection.find()
//     .sort({ time: -1 })
//     .limit(20);

//   res.json(data);
// });

// /* ================== START SERVER ================== */
// server.listen(5000, () => {
//   console.log("🚀 Server running on http://localhost:5000");
// });










// require("dotenv").config();

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");

// const app = express();
// const server = http.createServer(app);

// /* 🔥 SOCKET SETUP */
// const io = new Server(server, {
//   cors: { origin: "*" },
// });

// io.on("connection", (socket) => {
//   console.log("🔌 Client connected");
// });

// app.use(cors());
// app.use(express.json());

// /* ================== MongoDB ================== */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ Mongo Error:", err.message));

// /* ================== Schema ================== */
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now },
// });

// /* ================== Cloudinary ================== */
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });

// /* ================== Multer ================== */
// const upload = multer({ dest: "uploads/" });

// /* ================== ALERT FUNCTION ================== */
// function sendAlert() {
//   io.emit("elephantAlert", {
//     message: "🚨 DANGER!! Elephant Detected",
//   });
// }

// /* ================== Upload API ================== */
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     const filePath = req.file.path;

//     console.log("📤 Uploading to Cloudinary...");

//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video",
//       format: "mp4",
//     });

//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant",
//     });

//     fs.unlinkSync(filePath);

//     console.log("💾 Saved to MongoDB");

//     // 🔥 Trigger alert
//     sendAlert();

//     res.json(saved);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Error");
//   }
// });

// /* ================== GET CLIPS ================== */
// app.get("/clips", async (req, res) => {
//   try {
//     const data = await Clip.find().sort({ createdAt: -1 });
//     res.json(data);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Fetch error");
//   }
// });

// /* ================== STATS API ================== */
// app.get("/stats", async (req, res) => {
//   try {
//     const totalDetections = await Clip.countDocuments();

//     // Since only elephants → alerts = detections
//     const alertCount = totalDetections;

//     res.json({
//       totalDetections,
//       alertCount,
//     });
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Stats error");
//   }
// });

// /* ================== START SERVER ================== */
// server.listen(5000, () => {
//   console.log("🚀 Server running on http://localhost:5000");
// });








// require("dotenv").config();

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");
// const cloudinary = require("cloudinary").v2;
// const fs = require("fs");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");

// const app = express();
// const server = http.createServer(app);

// /* 🔥 SOCKET SETUP */
// const io = new Server(server, {
//   cors: { origin: "*" },
// });

// io.on("connection", (socket) => {
//   console.log("🔌 Client connected");
// });

// app.use(cors());
// app.use(express.json());

// /* ================== MongoDB ================== */
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ Mongo Error:", err.message));

// /* ================== Schema ================== */
// const Clip = mongoose.model("Clip", {
//   videoUrl: String,
//   animal: String,
//   createdAt: { type: Date, default: Date.now },
// });

// /* ================== Cloudinary ================== */
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });

// /* ================== Multer ================== */
// const upload = multer({ dest: "uploads/" });

// /* ================== ALERT FUNCTION ================== */
// function sendAlert() {
//   io.emit("elephantAlert", {
//     message: "🚨 DANGER!! Elephant Detected",
//   });
// }

// /* ================== UPLOAD API ================== */
// app.post("/upload", upload.single("video"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     const filePath = req.file.path;

//     console.log("📤 Uploading to Cloudinary...");

//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "video",
//       format: "mp4",
//     });

//     const saved = await Clip.create({
//       videoUrl: result.secure_url,
//       animal: "Elephant",
//     });

//     fs.unlinkSync(filePath);

//     console.log("💾 Saved to MongoDB");

//     // 🔥 Trigger alert
//     sendAlert();

//     res.json(saved);
//   } catch (err) {
//     console.log("❌ Upload Error:", err);
//     res.status(500).json({ error: "Upload failed" });
//   }
// });

// /* ================== GET CLIPS ================== */
// app.get("/clips", async (req, res) => {
//   try {
//     const data = await Clip.find().sort({ createdAt: -1 });
//     res.json(data);
//   } catch (err) {
//     console.log("❌ Fetch Error:", err);
//     res.status(500).json({ error: "Fetch error" });
//   }
// });

// /* ================== STATS API (FIXED) ================== */
// app.get("/stats", async (req, res) => {
//   try {
//     const totalDetections = await Clip.countDocuments();
//     const alertCount = totalDetections;

//     // 🔥 LAST 6 DAYS DATA
//     const daily = await Clip.aggregate([
//       {
//         $match: {
//           createdAt: {
//             $gte: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
//           },
//         },
//       },
//       {
//         $group: {
//           _id: {
//             $dateToString: {
//               format: "%Y-%m-%d",
//               date: "$createdAt",
//             },
//           },
//           count: { $sum: 1 },
//         },
//       },
//       { $sort: { _id: 1 } },
//     ]);

//     res.json({
//       totalDetections,
//       alertCount,
//       daily, // 🔥 IMPORTANT (for charts)
//     });
//   } catch (err) {
//     console.log("❌ Stats Error:", err);
//     res.status(500).json({ error: "Stats error" });
//   }
// });

// /* ================== START SERVER ================== */
// server.listen(5000, () => {
//   console.log("🚀 Server running on http://localhost:5000");
// });







require("dotenv").config();

const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const axios = require("axios");

// 🔥 NEW (EXPORT)
const { Parser } = require("json2csv");
const PDFDocument = require("pdfkit");

const app = express();
const server = http.createServer(app);

/* 🔥 SOCKET */
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", () => {
  console.log("🔌 Client connected");
});

app.use(cors());
app.use(express.json());

/* ================== MongoDB ================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err.message));

/* ================== Schema ================== */
const Clip = mongoose.model("Clip", {
  videoUrl: String,
  animal: String,
  createdAt: { type: Date, default: Date.now },
});

/* ================== Cloudinary ================== */
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

/* ================== Multer ================== */
const upload = multer({ dest: "uploads/" });

/* ================== ALERT ================== */
function sendAlert() {
  io.emit("elephantAlert", {
    message: "🚨 DANGER!! Elephant Detected",
  });
}

/* ================== UPLOAD ================== */
app.post("/upload", upload.single("video"), async (req, res) => {
  try {
    const filePath = req.file.path;

    console.log("📤 Uploading to Cloudinary...");

    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "video",
      format: "mp4",
    });

    const saved = await Clip.create({
      videoUrl: result.secure_url,
      animal: "Elephant",
    });

    fs.unlinkSync(filePath);

    console.log("💾 Saved to MongoDB");

    sendAlert();

    res.json(saved);
  } catch (err) {
    console.log("❌ Upload Error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

/* ================== GET CLIPS ================== */
app.get("/clips", async (req, res) => {
  try {
    const data = await Clip.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    console.log("❌ Fetch Error:", err);
    res.status(500).json({ error: "Fetch error" });
  }
});

/* ================== STATS ================== */
app.get("/stats", async (req, res) => {
  try {
    const totalDetections = await Clip.countDocuments();
    const alertCount = totalDetections;

    // 🔥 LAST 6 DAYS
    const daily = await Clip.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%d %b",
              date: "$createdAt",
            },
          },
          detections: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      totalDetections,
      alertCount,
      daily,
    });
  } catch (err) {
    console.log("❌ Stats Error:", err);
    res.status(500).json({ error: "Stats error" });
  }
});

/* ================== EXPORT CSV ================== */
app.get("/export/csv", async (req, res) => {
  try {
    const clips = await Clip.find();

    const data = clips.map((c) => ({
      Animal: c.animal,
      Video: c.videoUrl,
      Time: new Date(c.createdAt).toLocaleString(),
    }));

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("detections.csv");
    res.send(csv);
  } catch (err) {
    res.status(500).send("CSV error");
  }
});


/* ================== EXPORT PDF WITH THUMBNAIL ================== */
app.get("/export/pdf", async (req, res) => {
  try {
    const clips = await Clip.find();

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=detections.pdf"
    );

    doc.pipe(res);

    doc.fontSize(18).text("Elephant Detection Report", {
      align: "center",
    });

    doc.moveDown();

    for (let i = 0; i < clips.length; i++) {
      const c = clips[i];

      doc.fontSize(12).text(`${i + 1}. Animal: ${c.animal}`);
      doc.text(`Time: ${new Date(c.createdAt).toLocaleString()}`);

      try {
        // 🔥 GET VIDEO THUMBNAIL FROM CLOUDINARY
        const thumbnailUrl = c.videoUrl.replace(
          "/upload/",
          "/upload/so_1/" // frame at 1 sec
        );

        const response = await axios.get(thumbnailUrl, {
          responseType: "arraybuffer",
        });

        const imageBuffer = Buffer.from(response.data, "binary");

        doc.moveDown();
        doc.image(imageBuffer, {
          width: 300,
        });
      } catch (err) {
        doc.text("Thumbnail not available");
      }

      doc.moveDown();
      doc.text("Video Link:");
      doc.fillColor("blue").text(c.videoUrl);

      doc.fillColor("black");
      doc.moveDown(2);
    }

    doc.end();
  } catch (err) {
    console.log(err);
    res.status(500).send("PDF error");
  }
});

/* ================== START ================== */
server.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});