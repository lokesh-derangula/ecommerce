import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="w-full p-4">
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length === 0 ? (
          <div className="text-center col-span-full text-gray-500 font-medium">
            No products found.
          </div>
        ) : (
          products.map((p) => (
            <div
              key={p._id}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden group
                         transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {/* Shimmer / Shine Overlay */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-16 h-full bg-white opacity-20 
                                -translate-x-20 rotate-12 transform transition-all duration-500 
                                group-hover:translate-x-full"></div>
              </div>

              {/* Product Card with zoom effect */}
              <div className="overflow-hidden">
                <div className="transition-transform duration-500 group-hover:scale-110">
                  <ProductCard product={p} />
                </div>
              </div>

              {/* Add to Cart Overlay */}
              <button
                onClick={() => addToCart(p, 1)}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 translate-y-4
                           group-hover:opacity-100 group-hover:translate-y-0
                           bg-gradient-to-r from-sky-500 to-sky-600 text-white px-4 py-2 
                           rounded-full flex items-center gap-2 font-semibold shadow-md
                           transition-all duration-300 ease-out"
              >
                <ShoppingCart className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
