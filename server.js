const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "development";
const APP_VERSION = process.env.APP_VERSION || "1.0.0";
const startedAt = Date.now();

app.get("/", (req, res) => {
  res.json({
    message: "Cloud Infrastructure Deployment & Monitoring Capstone",
    environment: APP_ENV,
    version: APP_VERSION,
  });
});

// Health check endpoint used by Docker, Render and the uptime monitor
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime_seconds: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT} (${APP_ENV})`);
});
