import React from 'react';
import { Play } from 'lucide-react';


const HeroBanner = () => {
  return (
    <div className="w-full">
      <div className="bg-white px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F3E8FF] text-[#7C3AED] px-4 py-1.5 rounded-full font-medium text-sm">
              <div className="w-2.5 h-2.5 bg-[#7C3AED] rounded-full"></div>
              New: AI-Powered Tools Available
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#111827] leading-tight">
              Supercharge Your <span className='text-purple-500'>Digital Workflow</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl">
              Access premium AI tools, design assets, templates, and productivity
              software—all in one place. Start creating faster today.
            </p>
            <a href="#" className="block text-gray-700 font-medium hover:text-black transition">
              Explore Products
            </a>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-[#7C3AED] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#6D28D9] transition shadow-md text-lg">
                Explore Products
              </button>
              <button className="flex items-center gap-2 border border-gray-300 px-8 py-3.5 rounded-full font-semibold text-gray-800 hover:border-gray-400 hover:bg-gray-50 transition text-lg">
                <Play className="text-[#7C3AED]" size={20} fill="#7C3AED" />
                Watch Demo
              </button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <img 
              src="https://i.ibb.co.com/fGkTKshX/banner.png" 
              alt=""
              className="w-full max-w-lg rounded-2xl shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
      <div className="bg-[#7C3AED] text-white py-12 px-6 md:px-12 border-t-8 border-[#A855F7]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          
          <div className="flex-1 space-y-2">
            <h2 className="text-5xl md:text-6xl font-extrabold">50K+</h2>
            <p className="text-purple-100 text-xl font-medium">Active Users</p>
          </div>

          <div className="hidden md:block w-px h-24 bg-purple-400 opacity-50"></div>

          <div className="flex-1 space-y-2 relative">
            
            <h2 className="text-5xl md:text-6xl font-extrabold">200+</h2>
            <p className="text-purple-100 text-xl font-medium">Premium Tools</p>
          </div>
          <div className="hidden md:block w-px h-24 bg-purple-400 opacity-50"></div>

          <div className="flex-1 space-y-2">
            <h2 className="text-5xl md:text-6xl font-extrabold">4.9</h2>
            <p className="text-purple-100 text-xl font-medium">Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;