import express from "express";
import { cors } from "./middlewares/cors";
import { requestTimestamp } from "./middlewares/request-timestamp";
import { notFound } from "./middlewares/not-found";
import { errorHandler } from "./middlewares/error-handler";

const app = express();

app.use(cors)
app.use(express.json())
app.use(requestTimestamp)
app.use(notFound)
app.use(errorHandler)

export default app
