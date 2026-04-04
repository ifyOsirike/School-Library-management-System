exports.errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  if (err.code === 11000) {
    return res.status(400).json({ message: "Duplicate value detected", key: Object.keys(err.keyValue) });
  }
  res.status(500).json({ message: err.message });
};
