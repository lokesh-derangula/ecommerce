import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Shield } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        {/* Header */}
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-purple-500 mb-6 text-center">
          Your Profile
        </h2>

        {/* User Info */}
        <div className="space-y-4">
          {/* Name */}
          <div className="flex items-center p-4 bg-sky-100 rounded-xl shadow hover:shadow-md transition">
            <User className="text-sky-500 w-6 h-6" />
            <span className="ml-3 text-gray-600 font-medium">Name:</span>
            <span className="ml-2 font-semibold text-gray-800">{user.name}</span>
          </div>

          {/* Email */}
          <div className="flex items-center p-4 bg-sky-100 rounded-xl shadow hover:shadow-md transition">
            <Mail className="text-sky-500 w-6 h-6" />
            <span className="ml-3 text-gray-600 font-medium">Email:</span>
            <span className="ml-2 font-semibold text-gray-800">{user.email}</span>
          </div>

          {/* Role */}
          <div className="flex items-center p-4 bg-sky-100 rounded-xl shadow hover:shadow-md transition">
            <Shield className="text-sky-500 w-6 h-6" />
            <span className="ml-3 text-gray-600 font-medium">Role:</span>
            <span className="ml-2 font-semibold text-gray-800 capitalize">{user.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
