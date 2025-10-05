import { ApplicationError } from "../../error-handler/applicationError.js";
import { generateUniqueId } from "../../utils/generateUniqueId.js";
export default class PostModel {
  constructor(userId, caption, imageUrl) {
    this.userId = userId;
    this.caption = caption;
    this.imageUrl = imageUrl;
  }
  static getAllPosts() {
    return posts;
  }

  static getPostById(id) {
    let post = posts.find((p) => p.id == id);
    if (!post) {
      throw new ApplicationError("Post not Found", 404);
    }
    return post;
  }

  static getPostsByUser(userId) {
    let post = [];
    post = posts.filter((p) => p.userId == userId);
    if (!post) {
      throw new ApplicationError("User not Found", 404);
    }
    return post;
  }

  static deletePost(id) {
    const index = posts.findIndex((p) => p.id === parseInt(id));

    if (index === -1) {
      throw new ApplicationError("Post not found", 404);
    }

    posts.splice(index, 1);
  }

  static createPost(userId, caption, imageUrl) {
    let newPost = { id: generateUniqueId(), userId, caption, imageUrl };
    posts.push(newPost);
    return newPost;
  }

  static updatePost(postId, userId, caption, imageUrl) {
    let post = posts.find((p) => p.id === postId && p.userId === userId);

    post.caption = caption;
    post.imageUrl = imageUrl;
    return post;
  }
}

var posts = [
  {
    id: 1,
    userId: 2,
    caption: "This is Infinty Castle",
    imageUrl: "Daemon Slayer.png",
  },
];
