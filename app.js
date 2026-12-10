const express = require("express");
const app = express();

// Health check endpoint - CI/CD and load balancers ping this to confirm the app is alive
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// Reports which environment / version is running.
// Hit this after deployment to confirm the RIGHT version reached UAT.
app.get("/api/status", (req, res) => {
  res.status(200).json({
    service: "cicd-uat-poc",
    environment: process.env.NODE_ENV || "development",
    version: process.env.APP_VERSION || "local-dev",
    message: "If you can see this on UAT, the pipeline worked.",
  });
});

app.get("/", (req, res) => {
  res.send("CI/CD UAT POC is running. Try /health or /api/status");
});

app.get("/home", (req, res) => {
  res.send("Welcome to Pass!");
});

module.exports = app;