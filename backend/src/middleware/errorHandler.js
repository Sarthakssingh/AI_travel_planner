module.exports = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.url}:`, err.message);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ success: false, error: errors.join(', ') });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ success: false, error: `${field} already in use` });
  }

  if (err.name === 'CastError')
    return res.status(400).json({ success: false, error: 'Invalid ID format' });

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
};