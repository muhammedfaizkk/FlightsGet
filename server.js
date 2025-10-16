const express = require("express");
const flightRoutes = require("./routes/flights");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());

// Flight routes
app.use("/api/flights", flightRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
