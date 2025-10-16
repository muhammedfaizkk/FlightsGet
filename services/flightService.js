const axios = require("axios");
const { parseFlights } = require("../utils/helpers");

const fetchFlights = async ({ from, to, departureDate, returnDate, adults = 1, children = 0, infants = 0, cabinClass = "Economy", currency = "USD" }) => {
  let url;

  if (returnDate) {
    // Round-trip
    url = `https://api.flightapi.io/roundtrip/${process.env.FLIGHT_API_KEY}/${from}/${to}/${departureDate}/${returnDate}/${adults}/${children}/${infants}/${cabinClass}/${currency}`;
  } else {
    // One-way
    url = `https://api.flightapi.io/onewaytrip/${process.env.FLIGHT_API_KEY}/${from}/${to}/${departureDate}/${adults}/${children}/${infants}/${cabinClass}/${currency}`;
  }

  const response = await axios.get(url);
  const data = response.data;

  // Parse raw API response into structured flights
  const flights = parseFlights(data);

  return flights;
};

module.exports = { fetchFlights };
