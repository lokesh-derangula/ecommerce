import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { ShoppingBag, ShoppingCart, LogIn, UserPlus, User, LogOut, ShieldCheck, Shirt } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const nav = useNavigate();

  const handleLogout = async () => {
    await logout();
    nav('/');
  };

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-sky-600 hover:text-sky-700 transition-colors flex items-center gap-2"
        >
          <ShoppingBag className="w-8 h-8 text-sky-600 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          MyShop
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          {/* Products button */}
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500 text-white font-semibold 
                       hover:bg-blue-600 transition-colors shadow-md group"
          >
            <Shirt className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
            Products
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500 text-white font-semibold 
                       hover:bg-sky-600 transition-colors shadow-md group"
          >
            <ShoppingCart className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
            Cart
            <span
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full 
                         text-xs px-1.5 py-0.5 shadow"
            >
              {items.length}
            </span>
          </Link>

          {/* Auth buttons */}
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 
                           text-white font-medium hover:opacity-90 transition-opacity shadow-md group"
              >
                <User className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                Hi, {user.name}
              </Link>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white font-medium 
                             hover:bg-green-600 transition-colors shadow-md group"
                >
                  <ShieldCheck className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                  Admin
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white font-medium 
                           hover:bg-red-600 transition-colors shadow-md group"
              >
                <LogOut className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400 text-white font-medium 
                           hover:bg-sky-500 transition-colors shadow-md group"
              >
                <LogIn className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500 text-white font-medium 
                           hover:bg-purple-600 transition-colors shadow-md group"
              >
                <UserPlus className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
