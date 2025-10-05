import { ApplicationError } from "../../error-handler/applicationError.js";
import { generateUniqueId } from "../../utils/generateUniqueId.js";
export default class CommentModel {
  constructor(userId, postId, content) {
    this.userId = userId;
    this.postId = postId;
    this.content = content;
  }
  static getCommentsByPost(postId) {
    const postComments = comments.filter(
      (comment) => comment.postId === parseInt(postId)
    );

    return postComments;
  }

  static addComment(postId, userId, content) {
    if (!userId || !content) {
      throw new ApplicationError(
        "Missing required fields: userId, content.",
        404
      );
    }

    // Create new comment object
    const newComment = {
      id: generateUniqueId(), // Simple ID generation
      postId,
      userId,
      content,
    };

    // Add the new comment to the array
    comments.push(newComment);
    return newComment;
  }

  static deleteComment(commentId) {
    const initialLength = comments.length;

    // Filter out the comment to be deleted
    comments = comments.filter((comment) => comment.id !== parseInt(commentId));

    // Check if any comment was actually deleted
    if (comments.length === initialLength) {
      throw new ApplicationError("Comment not found.", 404);
    }

    res.status(200).json({ message: "Comment deleted successfully." });
  }
  static updateComment(commentId, content) {
    // Find the comment to update
    const commentToUpdate = comments.find(
      (comment) => comment.id === parseInt(commentId)
    );

    if (!commentToUpdate) {
      throw new ApplicationError("Comment not found.", 404);
    }

    // Update the comment's content
    commentToUpdate.content = content;
  }
}

var comments = [
  {
    id: 1,
    userId: 1,
    postId: 1,
    content: "Hello",
  },
];
