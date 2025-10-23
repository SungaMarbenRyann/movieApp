import React, { createContext, useState, useEffect } from 'react';
import { setAuthToken } from '../api';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('movie_user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    setAuthToken(user?.token || null);
    if (user) localStorage.setItem('movie_user', JSON.stringify(user));
    else localStorage.removeItem('movie_user');
  }, [user]);

  const login = (payload) => setUser(payload);
  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContext;
