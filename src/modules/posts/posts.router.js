
import {Router} from 'express';
import { postsSchema } from './posts.model.js';
import { getPosts, createPost } from './posts.controller.js';

const router = Router();

router.post('/post', addPosts);
router.delete( '/post/:id', deletePost);
router.get('/posts', getPosts);
export const postsRouter = router;