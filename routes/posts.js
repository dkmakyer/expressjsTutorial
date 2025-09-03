import express from "express";
const router = express.Router();
import { getPosts, getSinglePost, createPost, updatePost, deletePost } from "../controllers/postController.js";
//get all posts
router.get("/", getPosts);

//get single posts using path parameters
router.get("/:id", getSinglePost );

//Create a post
router.post("/", createPost);

//update post
router.put("/:id", updatePost);

//delete post 
router.delete("/:id", deletePost);


export default router;