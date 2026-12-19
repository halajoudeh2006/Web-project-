import express from 'express';
import Movie from '../models/Movie.js';
import { requireAuth } from '../models/middleware/auth.js';

const router = express.Router();

const getCurrentUserId = (req) =>
  String(req.session?.userId || req.user?._id || req.user?.id || '');

const isAdminUser = (req) =>
  req.session?.role === 'admin' || req.user?.role === 'admin';

router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load movies', error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (err) {
    res.status(400).json({ message: 'Invalid movie ID' });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { owner, ...safeBody } = req.body;
    const movie = await Movie.create({
      ...safeBody,
      owner: getCurrentUserId(req),
    });
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create movie', error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const userId = getCurrentUserId(req);
    const isAdmin = isAdminUser(req);
    const isOwner = movie.owner ? movie.owner.toString() === userId : isAdmin;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: you do not own this movie' });
    }

    const { owner, ...safeBody } = req.body;
    const updated = await Movie.findByIdAndUpdate(req.params.id, safeBody, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update movie', error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const userId = getCurrentUserId(req);
    const isAdmin = isAdminUser(req);
    const isOwner = movie.owner ? movie.owner.toString() === userId : isAdmin;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden: you do not own this movie' });
    }

    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: 'Movie deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete movie', error: err.message });
  }
});

export default router;
