import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:''});
  const [err, setErr] = useState('');
  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    if (form.password !== form.confirm) return setErr('Passwords do not match');
    try {
      await register(form.name, form.email, form.password);
      nav('/');
    } catch (error) {
      setErr(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-pink-500 mb-6">
          Create Account
        </h2>

        <form onSubmit={submit} className="space-y-5">
          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-4 w-5 h-5 text-pink-400" />
            <input
              type="text"
              placeholder="Name"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-400 shadow-md transition-all"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-4 w-5 h-5 text-pink-400" />
            <input
              type="email"
              placeholder="Email"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-400 shadow-md transition-all"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-4 w-5 h-5 text-pink-400" />
            <input
              type="password"
              placeholder="Password"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-400 shadow-md transition-all"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-4 w-5 h-5 text-pink-400" />
            <input
              type="password"
              placeholder="Confirm Password"
              className="peer w-full pl-10 p-4 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-400 shadow-md transition-all"
              value={form.confirm}
              onChange={e => setForm({ ...form, confirm: e.target.value })}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold shadow-md flex items-center justify-center gap-2 hover:from-pink-600 hover:to-pink-700 transition-all"
          >
            <User className="w-5 h-5" /> Register
          </button>

          {/* Error Message */}
          {err && <div className="text-red-600 mt-2 text-center">{err}</div>}
        </form>
      </div>
    </div>
  );
}
