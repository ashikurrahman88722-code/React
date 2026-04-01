import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="px-6 md:px-8 py-4 bg-white border-b border-gray-100">
      
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-[#7C3AED]">
          DigiTools
        </div>
        <div className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
          <div className="hover:text-black transition">Products</div>
          <div className="hover:text-black transition">Features</div>
          <div className="hover:text-black transition">Pricing</div>
          <div className="hover:text-black transition">Testimonials</div>
          <div className="hover:text-black transition">FAQ</div>
        </div>
        <div className="flex items-center space-x-4 md:space-x-6">
          
          {/* Cart */}
          <div className="text-gray-700 hover:text-black relative cursor-pointer">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </div>
          <div className="hidden md:block text-gray-700 font-medium">
            Login
          </div>
          <button className="hidden md:block bg-[#7C3AED] text-white px-6 py-2 rounded-full font-medium hover:bg-[#6D28D9] transition shadow-sm">
            Get Started
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mt-4 flex flex-col space-y-4 md:hidden text-gray-600 font-medium">
          <div className="hover:text-black">Products</div>
          <div className="hover:text-black">Features</div>
          <div className="hover:text-black">Pricing</div>
          <div className="hover:text-black">Testimonials</div>
          <div className="hover:text-black">FAQ</div>

          <div className="border-t pt-4 flex flex-col space-y-3">
            <div className="text-gray-700">Login</div>
            <button className="bg-[#7C3AED] text-white py-2 rounded-full">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;