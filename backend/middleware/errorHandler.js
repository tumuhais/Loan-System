export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Default error
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Specific error handling
  if (err.name === 'ValidationError') {
    status = 400;
    message = err.message;
  }

  if (err.name === 'NotFoundError') {
    status = 404;
    message = err.message || 'Resource not found';
  }

  if (err.name === 'UnauthorizedError') {
    status = 401;
    message = 'Unauthorized access';
  }

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { error: err })
  });
};

export class AppError extends Error {
  constructor(message, status = 500, name = 'Error') {
    super(message);
    this.status = status;
    this.name = name;
  }
}
