import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/login',{ email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        <input type="email" placeholder="Email" className="border p-2 w-full mb-3 rounded"
               value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="border p-2 w-full mb-3 rounded"
               value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <button className="bg-blue-500 text-white w-full p-2 rounded hover:bg-blue-600">Login</button>
      </form>
    </div>
  );
}
