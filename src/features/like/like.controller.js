import logger from "../../middlewares/logger.middleware.js";
import LikeModel from "./like.model.js";
export default class LikeController {
  getLikesByPost(req, res, next) {
    let postId = req.params.postid;
    logger.info("getLikesByPost postId :- " + postId.toString());
    let postlikes = LikeModel.getLikesByPost(postId);
    logger.info("getLikesByPost Response :- " + postlikes.toString());
    res.status(200).json(postlikes);
  }
  toggleLike(req, res, next) {
    let postId = req.params.postid;
    let userId = req.userId;
    logger.info(`toggleLike postId :- ${postId} userId = ${userId}`);
    LikeModel.toggleLike(postId, userId);
    res.status(200).json("Success");
  }
}
