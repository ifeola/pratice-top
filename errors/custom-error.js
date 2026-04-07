class CustomError extends Error {
	constructor(statusCode, message) {
		super(message);
		this.statusCode = statusCode;
		this.name = this.constructor.name; // "CustomError"

		// Error.captureStackTrace(this, this.constructor);
	}
}
class NotFoundError extends CustomError {
	constructor(message = "Resource not found") {
		super(404, message);
		this.name = "NotFoundError";
	}
}

class BadRequestError extends CustomError {
	constructor(message = "Bad request") {
		super(400, message);
		this.name = "BadRequestError";
	}
}

class UnauthorizedError extends CustomError {
	constructor(message = "Unauthorized") {
		super(401, message);
		this.name = "UnauthorizedError";
	}
}

export { CustomError, NotFoundError, BadRequestError, UnauthorizedError };
