export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);
    this.statusCode = statusCode;
    this.message = message;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error(message).stack();
    }
  }

  format() {
    const errorResponse = {
      statusCode: this.statusCode,
      message: this.message,
      success: false,
    };
    if (this.error && this.error.length > 0) {
      errorResponse.error = this.error;
    }

    return errorResponse;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource Not found") {
    super(404, message);
    this.message = message;
  }
}

export class ValidationError extends AppError {
  constructor(message = "validation Error") {
    if (Array.isArray(message)) {
      super(400, "Internal Validation failed");
      this.error = message;
    } else {
      super(400, message);
    }
  }
}

export class DbOperationError extends AppError {
  constructor(message = "Error in DB") {
    super(500, message);
    this.message = message;
  }
}

export function isAppError(error) {
  return (
    error instanceof AppError ||
    error instanceof ValidationError ||
    error instanceof NotFoundError ||
    error instanceof DbOperationError
  );
}
