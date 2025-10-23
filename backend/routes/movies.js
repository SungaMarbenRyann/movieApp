const express = require('express');
const Movie = require('../models/Movie');
const { verify, verifyAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/getMovies', async (req, res) => {
  try {
    const movies = await Movie.find().select('-comments');
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/getMovie/:id', verify, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate('comments.userId', 'name email');
    if (!movie) return res.status(404).json({ message: 'Not found' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/addMovie', verify, verifyAdmin, async (req, res) => {
  try {
    const { title, director, year, description, genre } = req.body;
    const movie = new Movie({ title, director, year, description, genre });
    await movie.save();
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/updateMovie/:id', verify, verifyAdmin, async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/deleteMovie/:id', verify, verifyAdmin, async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/addComment/:id', verify, async (req, res) => {
  try {
    if (req.user.isAdmin) return res.status(403).json({ message: 'Action Forbidden' });
    const { comment } = req.body;
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Not found' });
    movie.comments.push({ userId: req.user.id, text: comment });
    await movie.save();
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
