import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import Movies from './components/Movies';
import MovieDetails from './components/MovieDetails';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Navigate to="/movies" replace />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
            <Route path="/admin/movies" element={<AdminDashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}
