const express = require('express');
const cors = require('cors');
const movies = require('./movies');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /api/movies
app.get('/api/movies', (req, res) => {
  res.json(movies);
});

// GET /api/movies/:id
app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  res.json(movie);
});

// POST /api/movies (Bonus)
app.post('/api/movies', (req, res) => {
  const { title, year, genre, rating } = req.body;
  if (!title || !year || !genre || !rating) {
    return res.status(400).json({ error: 'title, year, genre and rating are required' });
  }
  const newMovie = {
    id: movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1,
    title,
    year: parseInt(year),
    genre,
    rating: parseFloat(rating),
  };
  movies.push(newMovie);
  res.status(201).json(newMovie);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
