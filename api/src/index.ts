import express from "express";
import rootRouter from "./routes/_router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rootRouter);

app.listen(4000, () => console.log("Server is running on port 4000"));
