import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import projectsRoute from "./routes/projects.js";
import contactRoute from "./routes/contact.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/projects", projectsRoute);
app.use("/api/contact", contactRoute);

// Default route
app.get("/", (req, res) => {
  res.send({ status: "ok", message: "Portfolio backend running" });
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
