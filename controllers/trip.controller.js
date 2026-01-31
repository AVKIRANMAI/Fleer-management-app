const supabase = require('../config/supabase');

exports.createTrip = async (req, res) => {
  const { vehicle_id, passengers } = req.body;

  const { data: vehicle } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', vehicle_id)
    .single();

  if (!vehicle.isavailable)
    return res.status(400).json({ message: 'Vehicle not available' });

  if (passengers > vehicle.allowed_passengers)
    return res.status(400).json({ message: 'Passengers exceeded' });

  await supabase.from('vehicles')
    .update({ isavailable: false })
    .eq('id', vehicle_id);

  await supabase.from('trips').insert([req.body]);
  res.status(201).json({ message: 'Trip created' });
};

exports.endTrip = async (req, res) => {
  const { tripId } = req.params;

  // get trip
  const { data: trip } = await supabase
    .from('trips')
    .select('*')
    .eq('id', tripId)
    .single();

  if (!trip) {
    return res.status(404).json({ message: 'Trip not found' });
  }

  // get vehicle
  const { data: vehicle } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', trip.vehicle_id)
    .single();

  const tripCost = trip.distance_km * vehicle.rate_per_km;

  // update trip
  await supabase
    .from('trips')
    .update({ iscompleted: true, tripcost: tripCost })
    .eq('id', tripId);

  // make vehicle available again
  await supabase
    .from('vehicles')
    .update({ isavailable: true })
    .eq('id', trip.vehicle_id);

  res.json({
    message: 'Trip ended successfully',
    tripCost
  });
};
