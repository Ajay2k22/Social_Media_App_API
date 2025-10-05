import express from "express";
import CommentController from "./comment.controller.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";

const commentRouter = express.Router();

const commentController = new CommentController();

commentRouter.get("/:postid", jwtAuth, commentController.getCommentsByPost);

// POST /api/comments/:postid - Add a new comment to a specific post
commentRouter.post("/:postid", jwtAuth, commentController.addComment);

// DELETE /api/comments/:id - Delete a specific comment by ID
commentRouter.delete("/:id", jwtAuth, commentController.deleteComment);

// PUT /api/comments/:id - Update a specific comment by ID
commentRouter.put("/:id", jwtAuth, commentController.updateComment);

export default commentRouter;
