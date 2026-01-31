const supabase = require('../config/supabase');

exports.addVehicle = async (req, res) => {
  const { owner_id } = req.body;

  const { data: owner } = await supabase
    .from('users')
    .select('*')
    .eq('id', owner_id)
    .single();

  if (!owner || owner.role !== 'owner') {
    return res.status(403).json({ message: 'Only owners allowed' });
  }

  const { error } = await supabase.from('vehicles').insert([req.body]);
  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json({ message: 'Vehicle added' });
};

exports.assignDriver = async (req, res) => {
  const { vehicleId } = req.params;
  const { driver_id } = req.body;

  // check driver exists and is driver
  const { data: driver } = await supabase
    .from('users')
    .select('*')
    .eq('id', driver_id)
    .single();

  if (!driver || driver.role !== 'driver') {
    return res.status(400).json({ message: 'Invalid driver' });
  }

  // assign driver to vehicle
  const { error } = await supabase
    .from('vehicles')
    .update({ driver_id })
    .eq('id', vehicleId);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ message: 'Driver assigned successfully' });
};
