// Handles requests to routes that do not exist
const notFound = (req, res, next) => {
  res.status(404).json({
    message: `Route not found: ${req.originalUrl}`,
  });
};

// Centralized error handler for Mongoose and server errors
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal server error";
  let errors = null;

  // Invalid MongoDB ObjectId or field cast failure
  if (err.name === "CastError") {
    statusCode = 400;
    message =
      err.path === "_id"
        ? "Invalid job application ID format"
        : `Invalid value provided for ${err.path}`;
  }

  // Mongoose schema validation failure
  if (err.name === "ValidationError") {
    statusCode = 400;
    errors = {};
    Object.values(err.errors).forEach((fieldErr) => {
      errors[fieldErr.path] = fieldErr.message;
    });
    message = Object.values(errors).join(". ");
  }

  // Malformed JSON request body
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON payload";
  }

  return res.status(statusCode).json({
    message,
    ...(errors ? { errors } : {}),
  });
};

module.exports = {
  notFound,
  errorHandler,
};
