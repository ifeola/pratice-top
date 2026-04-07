import {
	CustomError,
	NotFoundError,
	BadRequestError,
	UnauthorizedError,
} from "../errors/custom-error.js";
import sql from "../model/db.js";

const getAllBooks = async (req, res) => {
	const products = await sql`
		select * from products
	`;
	if (products.length == 0) {
		return next(new NotFoundError("No product found."));
	}

	res.status(200).json(products);
};

const getBook = async (req, res, next) => {
	const { id: productID } = req.params;

	const product = await sql`
		select * from products
		where id = ${productID}
	`;

	if (!product || product.length === 0) {
		return next(new NotFoundError("No product found."));
	}

	res.status(200).json(product);
};

export { getAllBooks, getBook };
