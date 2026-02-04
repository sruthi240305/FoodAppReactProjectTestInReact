import { Truck, Clock, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-96">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <p className="text-orange-500 font-semibold mb-2 text-sm">I'm lovin' it!</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              McDonald's East London
            </h1>
            
            {/* Info Boxes */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <div className="flex items-center gap-2 border border-gray-500 rounded-full px-4 py-2 w-fit text-sm">
                <Truck size={18} className="text-orange-500" />
                <div>
                  <p className="text-xs text-gray-400">Minimum Order</p>
                  <p className="font-semibold text-sm">12 GBP</p>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-gray-500 rounded-full px-4 py-2 w-fit text-sm">
                <Clock size={18} className="text-orange-500" />
                <div>
                  <p className="text-xs text-gray-400">Delivery in</p>
                  <p className="font-semibold text-sm">20-25 Minutes</p>
                </div>
              </div>
            </div>

            {/* Open Button */}
            <div>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center gap-2 text-sm">
                <Clock size={16} />
                Open until 3:00 AM
              </button>
            </div>
          </div>

          {/* Right Content - Image Card */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=450&fit=crop" 
              alt="McDonald's Meal"
              className="w-full h-72 object-cover rounded-lg"
            />
                {/* Rating Card Overlay */}
              <div className="absolute bottom-3 left-3 bg-white rounded-xl p-3 shadow-lg flex items-center gap-2">
                <div className="text-left">
                  <p className="text-3xl font-bold text-gray-900 leading-none">3.4</p>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < 3 ? 'fill-orange-500 text-orange-500' : 'text-gray-300'} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
