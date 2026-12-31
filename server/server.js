const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const jobRoutes = require("./routes/jobRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: CLIENT_URL,
  })
);
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "JobTrack API is running",
  });
});

// Job application routes
app.use("/api/jobs", jobRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start server only after MongoDB connects
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
