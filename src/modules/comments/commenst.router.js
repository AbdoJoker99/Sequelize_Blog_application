
import { Router } from "express";

import { commentSchema } from "./comment.model.js";

import { addComment, deleteComment, getComments, updateComments, findCommentForSpecificPost } from './comment.controller.js';

const router = Router();

import { addComment, deleteComment, getComments } from "./comment.controller.js";

router.post("/bulkOfComments", addComment);
router.delete("/comment/:id", deleteComment);
router.get("/comments", getComments);
router.put("/update/:id", updateComments); 
router.put('findcommentForspecificPost/:id', findCommentForSpecificPost);
router.get('searchComment/:id',searchComment);
router.get('/newestComments', getNewestComments);
router.get('/mostLikedComments', getMostLikedComments);
router.get('/mostCommentedPosts', getMostCommentedPosts);
router.get('/mostActiveUsers', getMostActiveUsers);
router.get('/mostActivePosts', getMostActivePosts);
router.get('/mostActiveAuthors', getMostActiveAuthors);
router.get('/details/:id', getCommentDetails);
export const commentsRouter = Router();