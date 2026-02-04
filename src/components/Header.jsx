import { MapPin, ShoppingBag, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white py-4">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header Box */}
        <div className="border border-gray-300 rounded-lg bg-gray-50 p-4">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Promo */}
            <div className="text-sm text-gray-700 flex-shrink-0">
              Get 5% off your first order,
              <span className="font-semibold text-orange-500 ml-1">Promo: ORDER5</span>
            </div>

            {/* Center/Right: Location */}
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <MapPin size={16} className="text-green-600 flex-shrink-0" />
              <span className="whitespace-nowrap">Regent Street, A4, A4201, London</span>
              <button className="text-orange-500 font-semibold text-sm ml-6 hover:text-orange-600 flex-shrink-0">
                Change Location
              </button>
            </div>

            {/* Right: Cart */}
            <div className="flex items-center bg-green-600 text-white rounded h-10 overflow-hidden hover:bg-green-700 transition cursor-pointer flex-shrink-0">
              <div className="flex items-center justify-center px-3 border-r border-green-700">
                <ShoppingBag size={18} />
              </div>
              <div className="px-3 text-xs font-semibold border-r border-green-700">
                23 Items
              </div>
              <div className="px-3 text-xs font-bold border-r border-green-700">
                GBP 79.89
              </div>
              <div className="px-2">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
