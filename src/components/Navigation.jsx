import { LogIn } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-3xl font-bold text-gray-900">
              Order<span className="text-orange-500">.</span>
            </div>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Special Offers
            </a>
            <a href="#" className="bg-orange-500 text-white px-6 py-2 rounded-full font-medium hover:bg-orange-600 transition">
              Restaurants
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Track Order
            </a>
          </nav>

          {/* Right: Login/Signup */}
          <div className="flex-shrink-0">
            <button className="bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium flex items-center gap-2 hover:bg-gray-800 transition">
              <LogIn size={18} />
              Login/Signup
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
