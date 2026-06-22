const validateAuth = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, error: 'Email and password are required' });
  if (!/\S+@\S+\.\S+/.test(email))
    return res.status(400).json({ success: false, error: 'Invalid email format' });
  if (password.length < 6)
    return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
  next();
};

const validateTrip = (req, res, next) => {
  const { destination, days, budgetType } = req.body;
  if (!destination?.trim())
    return res.status(400).json({ success: false, error: 'Destination is required' });
  if (!days || days < 1 || days > 30)
    return res.status(400).json({ success: false, error: 'Days must be between 1 and 30' });
  if (!['low', 'medium', 'high'].includes(budgetType))
    return res.status(400).json({ success: false, error: 'Budget type must be low, medium, or high' });
  next();
};

module.exports = { validateAuth, validateTrip };