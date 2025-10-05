import { generateUniqueId } from "../../utils/generateUniqueId.js";
export default class LikeModel {
  constructor(userId, postId) {
    this.userId = userId;
    this.postId = postId;
  }
  static getLikesByPost(postId) {
    let postLikes = [];
    postLikes = likes.filter((like) => like.postId === parseInt(postId));
    return postLikes;
  }

  static toggleLike(postId, userId) {
    const existingLikeIndex = likes.findIndex(
      (like) =>
        like.postId === parseInt(postId) && like.userId === parseInt(userId)
    );

    if (existingLikeIndex !== -1) {
      likes.splice(existingLikeIndex, 1);
    } else {
      const newLike = {
        likeId: generateUniqueId(), // Simple ID generation
        postId,
        userId,
      };
      likes.push(newLike);
    }
  }
}

var likes = [
  {
    id: 1,
    userId: 1,
    postId: 1,
  },
];
