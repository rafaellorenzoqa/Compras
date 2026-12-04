class AppError extends Error {
  constructor(message, status = 500, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

module.exports = {
  AppError,
  BadRequestError: (m, d) => new AppError(m, 400, d),
  UnauthorizedError: (m = 'Unauthorized') => new AppError(m, 401),
  NotFoundError: (m = 'Not found') => new AppError(m, 404),
  ConflictError: (m) => new AppError(m, 409),
};
