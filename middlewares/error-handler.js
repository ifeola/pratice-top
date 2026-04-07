import { CustomError } from "../errors/custom-error.js";

const errorHandlerMiddleware = (err, req, res, next) => {
	if (err instanceof CustomError) {
		return res.status(err.statusCode).json({ message: err.message });
	}

	res.status(500).json({ message: "internal server error." });
};

export { errorHandlerMiddleware };
