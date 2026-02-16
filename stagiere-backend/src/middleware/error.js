export const notFound = (req, res) => {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  console.error("❌", err);
  const status = err.status || (err.message && (err.message.includes("Only PDF") || err.message.includes("File")) ? 400 : undefined) || 500;
  res.status(status).json({ message: err.message || "Server error" });
};
