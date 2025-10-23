import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import UserContext from '../contexts/UserContext';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();

export default function AdminDashboard() {
  const { user } = useContext(UserContext);
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ title: '', director: '', year: '', description: '', genre: '' });

  useEffect(() => {
    if (!user || !user.isAdmin) return;
    (async () => {
      try {
        const res = await api.get('/movies/getMovies');
        setMovies(res.data);
      } catch (err) {
        notyf.error('Failed to load movies');
      }
    })();
  }, [user]);

  if (!user || !user.isAdmin) return <div className="alert alert-danger">Admin access only</div>;

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/movies/addMovie', { ...form, year: Number(form.year) });
      setMovies(prev => [res.data, ...prev]);
      setForm({ title: '', director: '', year: '', description: '', genre: '' });
      notyf.success('Movie added');
    } catch (err) {
      notyf.error(err.response?.data?.message || 'Failed to add movie');
    }
  };

  const del = async (id) => {
    try {
      await api.delete(`/movies/deleteMovie/${id}`);
      setMovies(prev => prev.filter(m => m._id !== id));
      notyf.success('Movie deleted');
    } catch (err) {
      notyf.error('Failed to delete movie');
    }
  };

  return (
    <div>
      <h3>Admin Dashboard</h3>

      <form onSubmit={create} className="mb-4">
        <div className="row g-2">
          <div className="col"><input className="form-control" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="col"><input className="form-control" placeholder="Director" value={form.director} onChange={e => setForm({ ...form, director: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Year" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Genre" value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <div className="col-auto"><button className="btn btn-success">Add</button></div>
        </div>
      </form>

      <table className="table table-bordered">
        <thead><tr><th>Title</th><th>Director</th><th>Year</th><th>Genre</th><th>Actions</th></tr></thead>
        <tbody>
          {movies.map(m => (
            <tr key={m._id}>
              <td>{m.title}</td>
              <td>{m.director}</td>
              <td>{m.year}</td>
              <td>{m.genre}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => del(m._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
