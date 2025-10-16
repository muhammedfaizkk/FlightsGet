function parseFlights(data) {
  const { itineraries, legs, segments, places } = data;

  if (!itineraries || !legs || !segments) return [];

  const getPlace = (id) => {
    const place = places.find(p => p.id === id);
    return place
      ? { id: place.id, code: place.code, name: place.name, city: place.cityName, country: place.countryName }
      : { id, code: null };
  };

  const getSegment = (segId) => {
    const seg = segments.find(s => s.id === segId);
    if (!seg) return null;
    return {
      id: seg.id,
      flightNumber: seg.marketing_flight_number,
      from: getPlace(seg.origin_place_id),
      to: getPlace(seg.destination_place_id),
      departure: seg.departure,
      arrival: seg.arrival,
      durationMinutes: seg.duration,
      airlineId: seg.marketing_carrier_id
    };
  };

  const getLeg = (legId) => {
    const leg = legs.find(l => l.id === legId);
    if (!leg) return null;
    return {
      id: leg.id,
      from: getPlace(leg.origin_place_id),
      to: getPlace(leg.destination_place_id),
      durationMinutes: leg.duration,
      stops: leg.stop_count,
      stopPlaces: leg.stop_ids?.flat().map(getPlace),
      segments: leg.segment_ids.map(getSegment)
    };
  };

  return itineraries.map(itinerary => {
    const outboundLegId = itinerary.leg_ids[0];
    const returnLegId = itinerary.leg_ids[1];

    return {
      id: itinerary.id,
      price: itinerary.pricing_options[0]?.price?.amount || null,
      currency: itinerary.pricing_options[0]?.price?.currency || "USD",
      bookingLink: itinerary.pricing_options[0]?.items[0]?.url || null,
      score: itinerary.score,
      outbound: getLeg(outboundLegId),
      return: returnLegId ? getLeg(returnLegId) : null
    };
  });
}

module.exports = { parseFlights };
