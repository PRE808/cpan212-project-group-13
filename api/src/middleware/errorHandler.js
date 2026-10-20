export function notFoundHandler(req, res, next) {
  next({
    status: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    details: null
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = Number.isInteger(err.status) ? err.status : 500;

  const message =
    status >= 500 && status < 600 && status !== 502 && status !== 504
      ? "Internal server error"
      : (err.message || "Request failed");

  res.status(status).json({
    error: {
      message,
      details: err.details ?? null
    }
  });
}
