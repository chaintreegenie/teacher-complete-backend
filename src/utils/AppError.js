class AppError extends Error {
  constructor(message, statusCode, errorCode) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode; // 프론트가 쓸 코드
  }
}

module.exports = AppError;
