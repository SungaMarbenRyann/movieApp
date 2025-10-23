import React, { useState, useContext } from 'react';
import api, { setAuthToken } from '../api';
import UserContext from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/users/login', { email, password });
      const token = res.data.access;
      const user = { ...res.data.user, token };
      setAuthToken(token);
      login(user);
      notyf.success('Logged in');
      navigate('/movies');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      notyf.error(msg);
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
