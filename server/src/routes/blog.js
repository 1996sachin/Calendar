import { Router } from 'express';
import slugify from 'slugify';
import { blogPosts } from '../services/sampleData.js';

export const blogRouter = Router();

blogRouter.get('/', (_req, res) => res.json(blogPosts));
blogRouter.get('/:slug', (req, res) => {
  const post = blogPosts.find((item) => item.slug === req.params.slug);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  return res.json(post);
});
blogRouter.post('/', (req, res) => {
  const slug = slugify(req.body.slug || req.body.title, { lower: true, strict: true });
  const post = { id: blogPosts.length + 1, ...req.body, slug };
  blogPosts.unshift(post);
  res.status(201).json(post);
});
