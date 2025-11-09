import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function onLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="bg-white p-4 rounded shadow mb-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="space-x-4">
          <Link to="/" className="font-bold">Shop</Link>
          <Link to="/" className="text-sm text-blue-600">Home</Link>
          <Link to="/about" className="text-sm text-blue-600">About</Link>
          <Link to="/auth" className="hover:text-blue-600">Login</Link>
          {user?.role === 'ADMIN' && <Link to="/admin" className="text-sm text-red-600">Admin</Link>}
        </div>
        <div>
          {user ? (
            <>
              <span className="text-sm mr-3">Hi, {user.name || user.email}</span>
              <button onClick={onLogout} className="text-sm text-gray-700">Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-sm text-blue-600">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}