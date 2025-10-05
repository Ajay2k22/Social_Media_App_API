import express from "express";
import swagger from "swagger-ui-express";
import cors from "cors";
import apiDocs from "./swagger.json" with { type: "json" };
import { ApplicationError } from "./src/error-handler/applicationError.js";
import postRouter from "./src/features/post/post.routes.js";
import userRouter from "./src/features/user/user.routes.js";
import likeRouter from "./src/features/like/like.routes.js";
import commentRouter from "./src/features/comment/comment.routes.js";
// import logger from "./src/middlewares/logger.middleware.js";

const server = express();

var corsOptions = {
  origin: "http://localhost:5500",
};
server.use(cors(corsOptions));

server.use(express.json());
server.use("/api-docs", swagger.serve, swagger.setup(apiDocs));

server.use("/api/posts",postRouter);
server.use("/api/comments",commentRouter);
server.use("/api/likes",likeRouter);
server.use("/api",userRouter);


server.get("/", (req, res) => {
  res.send("Welcome to Ecommerce APIs");
});

// Error handler middleware
server.use((err, req, res, next) => {
  console.log(err);
  if (err instanceof ApplicationError) {
    res.status(err.code).send(err.message);
  }

  // server errors.
  res.status(500).send("Something went wrong, please try later");
});

// 4. Middleware to handle 404 requests.
server.use((req, res) => {
  res
    .status(404)
    .send(
      "API not found. Please check our documentation for more information at localhost:3200/api-docs"
    );
});

// 5. Specify port.
server.listen(3200);

console.log("Server is running at 3200");
