import express from "express";
import PostController from "./post.controller.js";
import { upload } from "../../middlewares/fileUpload.middleware.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";
const postRouter = express.Router();

const postController = new PostController();

// GET /api/posts/all - Retrieve all posts
postRouter.get("/all", jwtAuth, postController.getAllPosts);

// GET /api/posts/:id - Retrieve a specific post by ID
postRouter.get("/:id", jwtAuth, postController.getPostById);

// GET /api/posts/ - Retrieve posts based on user credentials
postRouter.get("/", jwtAuth, postController.getPostsByUser);

// POST /api/posts/ - Create a new post (with image upload)
postRouter.post(
  "/",
  jwtAuth,
  upload.single("imageUrl"),
  postController.createPost
);

// DELETE /api/posts/:id - Delete a specific post by ID
postRouter.delete("/:id", jwtAuth, postController.deletePost);

// PUT /api/posts/:id - Update a specific post by ID (with image upload)
postRouter.put(
  "/:id",
  jwtAuth,
  upload.single("imageUrl"),
  postController.updatePost
);

export default postRouter;
