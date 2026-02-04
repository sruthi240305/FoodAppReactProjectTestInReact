import { Bell, Settings, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Products', href: '#' },
    { label: 'Services', href: '#' },
    { label: 'About', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Navigation */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 md:px-8">
          
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-green-600">FoodApp</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-green-600 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Bell size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Settings size={20} />
            </button>
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia"
                  alt="Avatar"
                  className="w-8 h-8 rounded-full"
                />
                <ChevronDown size={16} />
              </button>
              {isAccountMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                  <div className="font-semibold text-gray-900">Olivia Rhye</div>
                  <div className="text-sm text-gray-500">olivia@example.com</div>
                  <hr className="my-3" />
                  <div className="space-y-2">
                    <a href="#" className="block text-gray-700 hover:text-green-600">Profile</a>
                    <a href="#" className="block text-gray-700 hover:text-green-600">Settings</a>
                    <a href="#" className="block text-gray-700 hover:text-green-600">Sign out</a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <nav className="flex flex-col gap-4 p-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Order Food Delivered to Your Door
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Fast, fresh, and delicious food from your favorite restaurants. 
              Order now and get 5% off your first order with code ORDER5.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Order Now
            </button>
          </div>
          <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🍕</div>
              <p className="text-gray-600">Delicious Food Awaits</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose FoodApp?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Fast Delivery', desc: '30-minute guaranteed delivery' },
              { title: 'Fresh Food', desc: 'Quality ingredients & preparation' },
              { title: '24/7 Support', desc: 'We are always here to help' },
            ].map((feature) => (
              <div key={feature.title} className="bg-white p-8 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-gray-600">
          <p>&copy; 2026 FoodApp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
