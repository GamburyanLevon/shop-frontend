import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Admin from './components/Admin';
import ProtectedRoute from './ProtectedRoute';
import Auth from "./pages/Auth";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";





export default function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <Navbar />
      <main className="container mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/register" element={<Register />} />
          <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <ProtectedRoute adminOnly>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/products/new"
          element={
            <ProtectedRoute adminOnly>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
        path="/admin/products/:id/edit"
        element={
          <ProtectedRoute adminOnly>
            <EditProduct />
          </ProtectedRoute>
        }
      />


          <Route path="*" element={<div className="bg-white p-4 rounded shadow">Page not found</div>} />
        </Routes>
      </main>
    </div>
  );
}