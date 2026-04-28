import { useState } from "react";
export default function Cart({ cartArray }) {
  return (
    <div className="flex flex-col self-end min-h-screen bg-amber-400 w-[25vh] fixed overflow-hidden translate-x-5/6 hover:translate-x-0 transition-transform">
      <div className="p-4 font-bold border-b">Cart</div>
      <div className="flex-1 overflow-y-auto p-4">
        {cartArray && cartArray.length > 0 ? (
          cartArray.map((element) => (
            <div key={element.id} className="mb-4 p-2 bg-white rounded shadow-sm">
              <div className="font-semibold text-sm">{element.name}</div>
              <div className="text-xs text-gray-500">ID: {element.id}</div>
              <div className="text-sm">Qty: {element.quantity}</div>
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-600 italic">Your cart is empty</div>
        )}
      </div>
    </div>
  );
}