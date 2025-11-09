import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { AuthProvider } from './AuthContext'; // ✅ ADD THIS

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>       {/* ✅ WRAP APP */}
      <App />
    </AuthProvider>
  </BrowserRouter>
);
