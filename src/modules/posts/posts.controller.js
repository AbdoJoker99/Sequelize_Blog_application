 
import {Router} from 'express';
import { postsSchema } from './posts.model.js';
import {commentSchema} from '../comments/comment.model.js';
import { userSchema } from '../users/user.model.js';

export const addPosts = async (req, res) => {
    try {
        let { title, content, authorId } = req.body;
    
        let newPost = await postsSchema.create({
            title,
            content,
            authorId
        });
        if (!newPost) {
            return res.status(400).send({ message: 'Post creation failed' });
        } else {
            return res.status(201).send({ message: 'Post created successfully', post: { title } });
        }
    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        let {userid} = req.body;
        const post = await postsSchema.findByPk(id);
        if (!post) {
            return res.status(404).send({ message: 'Post not found' });
        }
        await post.destroy();
        res.status(200).send({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).send({ message: 'Error deleting post', error: error.message });
    }
}

export const getPosts = async (req, res) => {
    try {
        const posts = await postsSchema.findAll(
            {
                attributes: ['id', 'title', 'content'],
                include: [{ model: userSchema, attributes :['id','name'] },

                {model: commentSchema, as: 'author', attributes: ['id', 'content'] }

            ] 
            }
        );
        if (!posts || posts.length === 0) {
            return res.status(404).send({ message: 'No posts found' });
        }
        res.status(200).send({ posts });
    }
    catch (error) {
        res.status(500).send({ message: 'Error fetching posts', error: error.message });
    }
}
export const postsRouter = Router();

