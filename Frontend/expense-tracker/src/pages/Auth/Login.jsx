import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate authentication logic
    localStorage.setItem("token", "dummy_token"); // Root component in App.jsx checks for this
    navigate("/dashboard"); // Take user to the dashboard
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="lg:w-[30%] md:w-[50%] w-[90%] bg-white p-10 shadow-md rounded-lg flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Please enter your details to log in
        </p>
        
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email" 
            className="border p-2 w-full mb-4 rounded" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="border p-2 w-full mb-6 rounded" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button type="submit" className="bg-blue-500 text-white p-2 w-full rounded hover:bg-blue-600 transition">
            Login
          </button>
        </form>
        
        <p className="text-xs text-center mt-4">
          Don't have an account? <span className="text-blue-600 cursor-pointer" onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;