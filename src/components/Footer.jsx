import { Facebook, Instagram, Apple, Play } from 'lucide-react';

export default function Footer() {
  return (
    <footer>
      {/* Main Footer */}
      <div className="bg-gray-200 text-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            
            {/* Left - Brand */}
            <div>
              <div className="text-3xl font-bold mb-4 flex items-center">
                <span>Order</span>
                <span className="bg-black text-white rounded px-1.5 py-0.5 ml-1 text-lg">UK</span>
              </div>
              <div className="flex gap-2 mb-4">
                <button className="bg-black text-white px-3 py-1.5 rounded text-sm flex items-center gap-2 hover:bg-gray-800 transition">
                  <Apple size={16} />
                  App Store
                </button>
                <button className="bg-black text-white px-3 py-1.5 rounded text-sm flex items-center gap-2 hover:bg-gray-800 transition">
                  <Play size={16} />
                  Google Play
                </button>
              </div>
              <p className="text-sm text-gray-700">
                Company # 490039-445, Registered with<br />House of companies.
              </p>
            </div>

            {/* Middle - Newsletter */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-bold text-lg mb-3">Get Exclusive Deals in your inbox</h3>
              <div className="flex mb-2 max-w-md rounded-full overflow-hidden border border-gray-300">
                <input 
                  type="email" 
                  placeholder="youremail@gmail.com"
                  className="flex-1 px-4 py-2 bg-white text-sm text-gray-900 placeholder-gray-500 focus:outline-none"
                />
                <button className="bg-orange-500 text-white px-6 py-2 font-semibold hover:bg-orange-600 transition text-sm whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-600 mb-4">we wont spam, read our email policy</p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-900 hover:text-orange-500 transition">
                  <Facebook size={24} />
                </a>
                <a href="#" className="text-gray-900 hover:text-orange-500 transition">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-gray-900 hover:text-orange-500 transition">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-0.25 11-4-2.25 1-4.75 1.25-7.5.5a4.5 4.5 0 008-4c-1.5 1-3.5 1.5-5.5 1.5z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-900 hover:text-orange-500 transition">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right - Links */}
            <div className="col-span-1 md:col-span-1">
              <div className="grid grid-cols-2 gap-8">
                {/* Legal Pages */}
                <div>
                  <h3 className="font-bold text-sm mb-3">Legal Pages</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li><a href="#" className="hover:text-orange-500 transition">Terms and conditions</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Privacy</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Cookies</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Modern Slavery Statement</a></li>
                  </ul>
                </div>

                {/* Important Links */}
                <div>
                  <h3 className="font-bold text-sm mb-3">Important Links</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li><a href="#" className="hover:text-orange-500 transition">Get help</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Add your restaurant</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Sign up to deliver</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition">Create a business account</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-900 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; Order.uk Copyright 2024. All Rights Reserved.</p>
            <div className="flex gap-6 mt-3 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Pricing</a>
              <a href="#" className="hover:text-white transition">Do not sell or share my personal information</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
