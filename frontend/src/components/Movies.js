import React, { useEffect, useState } from 'react';
import api from '../api';
import MovieCard from './MovieCard';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();

export default function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/movies/getMovies');
        setMovies(res.data);
      } catch (err) {
        notyf.error('Failed to load movies');
      }
    })();
  }, []);

  return (
    <div>
      <h3>Movies</h3>
      <div className="row">
        {movies.map(m => (
          <div key={m._id} className="col-md-4 mb-3">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </div>
  );
}
