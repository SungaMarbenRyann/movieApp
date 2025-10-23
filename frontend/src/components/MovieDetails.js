import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import UserContext from '../contexts/UserContext';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [comment, setComment] = useState('');
  const { user } = useContext(UserContext);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/movies/getMovie/${id}`);
        setMovie(res.data);
      } catch (err) {
        notyf.error('Failed to load movie (requires login).');
      }
    })();
  }, [id]);

  const submitComment = async (e) => {
    e.preventDefault();
    if (!comment) return;
    try {
      const res = await api.patch(`/movies/addComment/${id}`, { comment });
      setMovie(res.data);
      setComment('');
      notyf.success('Comment posted');
    } catch (err) {
      notyf.error(err.response?.data?.message || 'Failed to post comment');
    }
  };

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="col-md-8 offset-md-2">
      <h3>{movie.title} ({movie.year})</h3>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p>{movie.description}</p>

      <h5>Comments</h5>
      {movie.comments?.length === 0 && <p>No comments yet.</p>}
      <ul className="list-group mb-3">
        {movie.comments?.map(c => (
          <li key={c._id || c.date} className="list-group-item">
            <strong>{c.userId?.name || c.userId?.email || 'User'}</strong>: {c.text}
            <div className="text-muted small">{new Date(c.date).toLocaleString()}</div>
          </li>
        ))}
      </ul>

      {user && !user.isAdmin ? (
        <form onSubmit={submitComment}>
          <div className="mb-3">
            <label className="form-label">Add comment</label>
            <textarea className="form-control" value={comment} onChange={e => setComment(e.target.value)} />
          </div>
          <button className="btn btn-primary">Post Comment</button>
        </form>
      ) : (
        <div className="alert alert-info">You must be logged in as a non-admin to post comments.</div>
      )}
    </div>
  );
}
