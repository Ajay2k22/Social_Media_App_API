import { ApplicationError } from "../../error-handler/applicationError.js";
import logger from "../../middlewares/logger.middleware.js";
import CommentModel from "./comment.model.js";

export default class CommentController {
  getCommentsByPost(req, res, next) {
    let postId = req.params.postid;
    logger.info(`getCommentsByPost postId :- ${postId.toString()}`);
    let postComments = CommentModel.getCommentsByPost(postId);
    logger.info(`getCommentsByPost postComments :- ${postComments.toString()}`);
    if (postComments.length === 0) {
      throw new ApplicationError("No comments found for this post.", 404);
    }

    res.status(200).json(postComments);
  }
  addComment(req, res, next) {
    const postId = parseInt(req.params.postid);
    const { content } = req.body;
    const userId = req.userId;
    logger.info(
      `addComment postId :- ${postId.toString()}, userId :- ${userId}, content :- ${content}`
    );
    let comment = CommentModel.addComment(postId, userId, content);
    logger.info(`addComment Response :- ${comment.toString()}`);
    res.status(200).json(comment);
  }
  deleteComment(req, res, next) {
    let commentId = parseInt(req.params.id);
    logger.info(`deleteComment commentId :- ${commentId.toString()}`);
    CommentModel.deleteComment(commentId);
    logger.info(`deleteComment Deleted Successfully for Id :- ${commentId}`);
    res.status(200).json({ message: "Comment deleted successfully." });
  }
  updateComment(req, res, next) {
    let commentId = parseInt(req.params.id);
    let content = req.body.content;
    logger.info(
      `updateComment commentId :- ${commentId.toString()} and content :- ${content.toString()}`
    );

    CommentModel.updateComment(commentId, content);
    logger.info(`updateComment Updated Successfully`);
    res.status(200).json({ message: "Comment updated successfully." });
  }
}
