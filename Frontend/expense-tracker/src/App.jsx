import React from "react";
// Import the necessary components from react-router-dom
import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";

// Dashboard Pages
import Home from "./pages/Dashboard/Home";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";

const App = () => {
  return (
    // REMOVED <Router> here because it's already in main.jsx
    <Routes>
      <Route path="/" element={<Root />} />
      
      <Route path="/dashboard" element={<Home />} />
      <Route path="/income" element={<Income />} />
      <Route path="/expense" element={<Expense />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Catch-all route */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
};

export default App;