const errorMiddleware = (err, req, res, next) => {

  let statusCode =
    res.statusCode === 200
      ? 500
      : res.statusCode;

  let message = err.message || "Server Error";

  res.status(statusCode).json({
    success: false,
    message,
    stack:
      process.env.NODE_ENV === "production"
        ? null
        : err.stack,
  });
};

export default errorMiddleware;