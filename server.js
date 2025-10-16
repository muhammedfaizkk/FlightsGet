const express = require("express");
const flightRoutes = require("./routes/flights");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// ✅ Default route (for testing if server runs)
app.get("/", (req, res) => {
  res.send("Flight API is running ✈️");
});

// ✅ Flight routes
app.use("/api/flights", flightRoutes);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
