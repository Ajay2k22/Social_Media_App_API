import express from "express";
import LikeController from "./like.controller.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";

const likeRouter = express.Router();
const likeController = new LikeController();

likeRouter.get("/:postid", jwtAuth, likeController.getLikesByPost);

likeRouter.get("/toggle/:postid", jwtAuth, likeController.toggleLike);
export default likeRouter;
