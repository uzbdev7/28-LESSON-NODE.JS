import express from "express";
import morgan from "morgan";

import userRouter from "./src/routes/users.router.js";
import postRouter from "./src/routes/posts.router.js";

import { logger } from "./src/middleware/logger.js";
import { auth } from "./src/middleware/auth.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const app = express();


app.use(express.json());
app.use(morgan("dev"));
app.use(logger);

// Routes
app.use("/users", userRouter);
app.use("/posts", auth, postRouter);


app.use(errorHandler);

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
