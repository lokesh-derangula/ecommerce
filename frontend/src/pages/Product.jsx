import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../contexts/CartContext';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  if (!product) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white p-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl w-full grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-2xl p-6"
      >
        {/* Product Image */}
        <motion.div
          className="flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/400x400'}
            alt={product.name}
            className="w-full max-h-[500px] object-contain rounded-2xl shadow-lg hover:shadow-2xl transition-all"
          />
        </motion.div>

        {/* Product Details */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div>
            <h1 className="text-3xl font-bold text-sky-600 hover:text-sky-700 transition-colors">
              {product.name}
            </h1>
            <p className="mt-3 text-gray-700">{product.description}</p>
            <p className="mt-5 text-2xl font-semibold text-sky-700">
              ₹{product.price.toFixed(2)}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <label className="font-semibold text-gray-700">Quantity:</label>
            <div className="flex items-center border rounded-full overflow-hidden shadow-sm">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-2 bg-sky-100 text-sky-600 hover:bg-sky-200 transition"
              >
                <Minus className="w-4 h-4" />
              </motion.button>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={e => setQty(Math.max(1, +e.target.value))}
                className="w-16 text-center p-2 outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setQty(qty + 1)}
                className="px-3 py-2 bg-sky-100 text-sky-600 hover:bg-sky-200 transition"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product, qty)}
            className="w-full py-3 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold shadow-md flex items-center justify-center gap-2 hover:from-sky-600 hover:to-sky-700 transition-all"
          >
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
