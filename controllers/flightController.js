const { fetchFlights } = require("../services/flightService");

const getFlights = async (req, res) => {
  const { from, to, departureDate, returnDate, adults } = req.query;

  if (!from || !to || !departureDate) {
    return res.status(400).json({ error: "Missing required query parameters" });
  }

  try {
    const flights = await fetchFlights({ from, to, departureDate, returnDate, adults });
    res.json(flights);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch flights" });
  }
};

module.exports = { getFlights };
