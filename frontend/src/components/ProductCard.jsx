import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden p-4 hover:shadow-lg transition-shadow">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/300x200'}
          alt={product.name}
          className="w-full h-52 object-cover rounded-md"
        />
        <h3 className="mt-3 font-semibold text-gray-800 truncate">{product.name}</h3>
      </Link>
      <p className="mt-1 font-bold text-blue-600">₹{product.price.toFixed(2)}</p>
    </div>
  );
}
