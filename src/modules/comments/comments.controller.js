
import { Router } from 'express';

import { postsSchema } from './posts.model.js';
import {commentSchema} from '../comments/comment.model.js';
import { userSchema } from '../users/user.model.js';


export const addComment = async (req, res) => {
    try {
        let { content, authorId } = req.body;
        let newComment = await commentSchema.create({
            content,
            authorId
        });
        if (!newComment) {
            return res.status(400).send({ message: 'Comment creation failed' });
        } else {
            return res.status(201).send({ message: 'Comment created successfully', comment: { content } });
        }
    } catch (error) {
        console.error('Error creating comment:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}
export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await commentSchema.findByPk(id);
        if (!comment) {
            return res.status(404).send({ message: 'Comment not found' });
        }
        await comment.destroy();
        res.status(200).send({ message: 'Comment deleted successfully' });
    } catch (error) {
        res.status(500).send({ message: 'Error deleting comment', error: error.message });
    }
}
export const getComments = async (req, res) => {
    try {
        const comments = await commentSchema.findAll({
            attributes: ['id', 'content'],
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comments || comments.length === 0) {
            return res.status(404).send({ message: 'No comments found' });
        }
        res.status(200).send({ comments });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching comments', error: error.message });
    }
}

export const updateComments = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        const comment = await commentSchema.findByPk(id);
        if (!comment) {
            return res.status(404).send({ message: 'Comment not found' });
        }
        comment.content = content;
        await comment.save();
        res.status(200).send({ message: 'Comment updated successfully', comment });
    } catch (error) {
        res.status(500).send({ message: 'Error updating comment', error: error.message });
    }
}

export const findCommentForSpecificPost = async (req, res) => {
    try {
        const { id } = req.params;
        const comments = await commentSchema.findAll({
            where: { postId: id },
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comments || comments.length === 0) {
            return res.status(404).send({ message: 'No comments found for this post' });
        }
        res.status(200).send({ comments });
    }
    catch (error) {
        res.status(500).send({ message: 'Error fetching comments for post', error: error.message });
    }
}

export const searchComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.query;
        if (!content) {
            return res.status(400).send({ message: 'Content query parameter is required' });
        }
       const comment = await commentSchema.findAll({
            where: { content: { [Op.like]: `%${content}%` }, postId
: id },
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comment) {
            return res.status(404).send({ message: 'Comment not found' });
        }
        res.status(200).send({ comment });
    } catch (error) {
        res.status(500).send({ message: 'Error searching for comment', error: error.message });
    }
}

export const getNewestComments = async (req, res) => {
    try {
        const comments = await commentSchema.findAll({
            order: [['createdAt', 'DESC']],
            limit: 10,
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comments || comments.length === 0) {
            return res.status(404).send({ message: 'No comments found' });
        }
        res.status(200).send({ comments });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching newest comments', error: error.message });
    }
}

export const getMostLikedComments = async (req, res) => {
    try {
        const comments = await commentSchema.findAll({
            order: [['likes', 'DESC']],
            limit: 10,
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comments || comments.length === 0) {
            return res.status(404).send({ message: 'No comments found' });
        }
        res.status(200).send({ comments });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching most liked comments', error: error.message });
    }
}

export const getMostCommentedPosts = async (req, res) => {
    try {
        const posts = await postsSchema.findAll({
            attributes: ['id', 'title'],
            include: [{
                model: commentSchema,
                attributes: [],
                required: true
            }],
            group: ['posts.id'],
            order: [[sequelize.fn('COUNT', sequelize.col('comments.id')), 'DESC']],
            limit: 10
        });
        if (!posts || posts.length === 0) {
            return res.status(404).send({ message: 'No posts found' });
        }
        res.status(200).send({ posts });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching most commented posts', error: error.message });
    }

}
export const getMostActiveUsers = async (req, res) => {
    try {
        const users = await userSchema.findAll({
            attributes: ['id', 'name'],
            include: [{
                model: commentSchema,
                attributes: [],
                required: true
            }],
            group: ['user.id'],
            order: [[sequelize.fn('COUNT', sequelize.col('comments.id')), 'DESC']],
            limit: 10
        });
        if (!users || users.length === 0) {
            return res.status(404).send({ message: 'No active users found' });
        }
        res.status(200).send({ users });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching most active users', error: error.message });
    }
}
export const getMostActivePosts = async (req, res) => {
    try {
        const posts = await postsSchema.findAll({
            attributes: ['id', 'title'],
            include: [{
                model: commentSchema,
                attributes: [],
                required: true
            }],
            group: ['posts.id'],
            order: [[sequelize.fn('COUNT', sequelize.col('comments.id')), 'DESC']],
            limit: 10
        });
        if (!posts || posts.length === 0) {
            return res.status(404).send({ message: 'No active posts found' });
        }
        res.status(200).send({ posts });
    }
    catch (error) {
        res.status(500).send({ message: 'Error fetching most active posts', error: error.message });
    }
}
export const getMostActiveAuthors = async (req, res) => {
    try {
        const authors = await userSchema.findAll({
            attributes: ['id', 'name'],
            include: [{
                model: commentSchema,
                attributes: [],
                required: true
            }],
            group: ['user.id'],
            order: [[sequelize.fn('COUNT', sequelize.col('comments.id')), 'DESC']],
            limit: 10
        });
        if (!authors || authors.length === 0) {
            return res.status(404).send({ message: 'No active authors found' });
        }
        res.status(200).send({ authors });
    }
    catch (error) {
        res.status(500).send({ message: 'Error fetching most active authors', error: error.message });
    }
}
export const getCommentDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await commentSchema.findByPk(id, {
            include: [{ model: userSchema, attributes: ['id', 'name'] }]
        });
        if (!comment) {
            return res.status(404).send({ message: 'Comment not found' });
        }
        res.status(200).send({ comment });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching comment details', error: error.message });
    }
}










export const commentsRouter = Router();