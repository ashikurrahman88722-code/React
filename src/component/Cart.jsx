import React from 'react';
import { ShoppingCart } from "lucide-react";
const Cart = ({ carts, handleRemove, handleCheckout}) => {
  
  const total = carts.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Your Cart</h2>

        
        <div className="space-y-4 mb-6">
          {carts.length === 0 ? (
            <p className="text-center text-gray-400 flex flex-col items-center gap-2">
              <ShoppingCart size={50} />Your cart is empty</p>
          ) : (
            
            carts.map((item) => (
              <div key={item.id} className="flex items-center bg-[#F8F9FE] p-4 rounded-xl">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-xl mr-4">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                  <p className="text-gray-400 text-xs">
                    {item.currency}{item.price}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-pink-500 text-xs font-semibold hover:text-pink-600"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-400 text-sm">Total:</span>
          <span className="text-2xl font-bold text-gray-900">${total}</span>
        </div>

        <button onClick={handleCheckout} className="w-full bg-[#7C2CFB] hover:bg-[#6A22D9] text-white font-semibold py-3.5 rounded-full transition-colors duration-300 shadow-lg shadow-purple-200">
          Proceed To Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;

