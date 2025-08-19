import express ,{json} from 'express';
import dpconnection from './database/connection/connection.js';
import userRouter from './src/modules/user.router.js';
import { userSchema } from './src/users/user.model.js';
import { signup, updateUser, getUserByEmail, getUserById } from './src/users/user.controller.js';
import { postsRouter } from './src/modules/posts/posts.router.js';
import { commentsRouter } from './src/modules/comments/comments.controller.js';
import { postsSchema } from './src/modules/posts/posts.model.js';
import {commentSchema} from './src/modules/comments/comment.model.js';

const {Router} = require('express');

const router = Router();

const port = process.env.PORT || 3000;

router.use(json());

router.use('/users', userRouter);
router.use('/posts', postsRouter);
router.use('/comments', commentsRouter);


router.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


module.exports = router;
