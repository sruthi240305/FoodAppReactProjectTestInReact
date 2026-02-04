import { Search } from 'lucide-react';

export default function MenuSearch() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-6">
      <div className="flex items-center justify-between gap-8">
        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 whitespace-nowrap">
          All Offers from McDonald's East London
        </h2>

        {/* Search Bar */}
        <div className="flex-1 max-w-sm">
          <div className="relative">
            <input
              type="text"
              placeholder="Search from menu..."
              className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-full text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Search size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
