const supabase = require('../config/supabase');

exports.analytics = async (req, res) => {
  const users = await supabase.from('users').select('role');
  const vehicles = await supabase.from('vehicles').select('id');
  const trips = await supabase.from('trips').select('id');

  res.json({
    customers: users.data.filter(u => u.role === 'customer').length,
    owners: users.data.filter(u => u.role === 'owner').length,
    drivers: users.data.filter(u => u.role === 'driver').length,
    vehicles: vehicles.data.length,
    trips: trips.data.length
  });
};
