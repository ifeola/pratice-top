import express from "express";
import router from "./routes/book.js";
import { errorHandlerMiddleware } from "./middlewares/error-handler.js";

const app = express();
const port = process.env.PORT || 3000;

app.use("/api/v1/products", router);
app.use(errorHandlerMiddleware);

app.listen(port, () => console.log(`App listening on port ${port}!`));
