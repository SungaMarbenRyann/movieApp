import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title} ({movie.year || 'N/A'})</h5>
        <h6 className="card-subtitle mb-2 text-muted">{movie.director || 'Unknown'}</h6>
        <p className="card-text">{movie.description ? (movie.description.length > 120 ? movie.description.slice(0, 120) + '...' : movie.description) : ''}</p>
        <div className="mt-auto">
          <Link className="btn btn-primary" to={`/movies/${movie._id}`}>View Movie</Link>
        </div>
      </div>
    </div>
  );
}
