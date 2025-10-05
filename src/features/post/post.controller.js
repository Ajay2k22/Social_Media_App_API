import logger from "../../middlewares/logger.middleware.js";
import PostModel from "./post.model.js";

export default class PostController {
  getAllPosts(req, res, next) {
    let posts = PostModel.getAllPosts();
    logger.info("Response :-" + posts.toString());
    return res.status(200).send(posts);
  }
  getPostById(req, res, next) {
    let id = req.params.id;
    logger.info("getPostById Id :-" + id.toString());

    let post = PostModel.getPostById(id);
    logger.info("getPostById Response :-" + post.toString());

    return res.status(200).send(post);
  }
  getPostsByUser(req, res, next) {
    let userId = req.userId;
    logger.info("getPostsByUser userId :-" + userId.toString());
    let post = PostModel.getPostsByUser(userId);
    logger.info("getPostsByUser Response  :-" + post.toString());
    return res.status(200).send(post);
  }
  createPost(req, res, next) {
    let userId = req.userId;
    let imageUrl = req.file.filename;
    const { caption } = req.body;
    const newPost = PostModel.createPost(userId, caption, imageUrl);
    return res.status(200).json(newPost);
  }
  updatePost(req, res, next) {
    let postId = parseInt(req.params.id);
    let userId = req.userId;
    let imageUrl = req.file.filename;
    const { caption } = req.body;
    const updatedPost = PostModel.updatePost(postId, userId, caption, imageUrl);
    return res.status(200).json(updatedPost);
  }
  deletePost(req, res, next) {
    let id = req.params.id;
    logger.info("deletePost Id :-" + id.toString());
    PostModel.deletePost(id);
    logger.info("deletePost, Post Deleted Successfully");
    return res.status(200).send("Post Deleted Successfully");
  }
}
