import React from 'react';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="flex items-center gap-4 bg-white p-3 rounded">
      <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} className="w-20 h-20 object-cover rounded" />
      <div className="flex-1">
        <div className="font-semibold">{item.name}</div>
        <div>${item.price.toFixed(2)}</div>
      </div>
      <div className="flex items-center gap-2">
        <input type="number" min="1" value={item.qty} onChange={e => onUpdate(item.product, Math.max(1, +e.target.value))} className="input w-20" />
        <button onClick={() => onRemove(item.product)} className="text-red-600">Remove</button>
      </div>
    </div>
  );
}
