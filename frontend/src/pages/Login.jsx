import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:''});
  const [err, setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      nav('/');
    } catch (error) {
      setErr(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-purple-500 mb-6">
          Login
        </h2>

        <form onSubmit={submit} className="space-y-5">
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-4 w-5 h-5 text-purple-400" />
            <input
              type="email"
              placeholder="Email"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-400 shadow-md transition-all"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-4 w-5 h-5 text-purple-400" />
            <input
              type="password"
              placeholder="Password"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-400 shadow-md transition-all"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold shadow-md flex items-center justify-center gap-2 hover:from-purple-600 hover:to-purple-700 transition-all"
          >
            <LogIn className="w-5 h-5" /> Login
          </button>

          {/* Error Message */}
          {err && <div className="text-red-600 mt-2 text-center">{err}</div>}
        </form>

        <div className="mt-4 text-sm text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-purple-500 font-semibold hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
