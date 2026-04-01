import React from 'react';
import { FaYoutube, FaFacebook, FaTwitter } from 'react-icons/fa';

const FooterSection = () => {
  return (
    <div className="font-sans">
      <section className="bg-purple-600 py-24 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready To Transform Your Workflow?
          </h2>
          <p className="text-purple-100 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who are already using Digitools to work smarter. 
            Start your free trial today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
              Explore Products
            </button>
            <button className="border-2 border-purple-400 text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-colors">
              View Pricing
            </button>
          </div>
          
          <p className="text-purple-200 text-sm">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>
      <footer className="bg-[#0f172a] text-gray-400 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            
            {/* Logo & About */}
            <div className="lg:col-span-2">
              <h2 className="text-white text-3xl font-bold mb-4">DigiTools</h2>
              <p className="max-w-xs leading-relaxed">
                Premium digital tools for creators, professionals, and businesses. 
                Work smarter with our suite of powerful tools.
              </p>
            </div>

            {/* Links - Product */}
            <div>
              <h4 className="text-white font-semibold mb-6">Product</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>

            {/* Links - Company */}
            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>

            {/* Links - Resources & Social */}
            <div>
              <h4 className="text-white font-semibold mb-6">Resources</h4>
              <ul className="space-y-4 text-sm mb-8">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
              
              <h4 className="text-white font-semibold mb-4">Social Links</h4>
              <div className="flex gap-3">
                <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
                  <FaYoutube size={18} />
                </a>
                <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
                  <FaFacebook size={18} />
                </a>
                <a href="#" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
                  <FaTwitter size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center gap-4 text-xs">
            <p>© 2026 Digitools. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FooterSection;