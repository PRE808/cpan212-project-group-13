export function notFoundHandler(req, res, next) {
  next({
    status: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    details: null
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  let status = Number.isInteger(err.status) ? err.status : 500;
  let message = err.message || "Request failed";
  let details = err.details ?? null;

  if (err.name === "ValidationError") {
    status = 400;
    message = "Validation failed";
    details = Object.values(err.errors).map((fieldError) => ({
      field: fieldError.path,
      message: fieldError.message
    }));
  }

  if (err.name === "CastError") {
    status = 404;
    message = "Resource not found";
    details = { field: err.path, value: err.value };
  }

  if (status >= 500) {
    message = "Internal server error";
    details = null;
  }

  res.status(status).json({
    error: {
      message,
      details
    }
  });
}
