import { Plus } from 'lucide-react';

export default function ProductCard({ name, price, image = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description = 'Classic Burger with fresh ingredients & toppings' }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex">
      {/* Left: Text Content */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1 text-sm line-clamp-2">
            {name}
          </h3>
          <p className="text-xs text-gray-600 mb-3 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
        <p className="font-bold text-gray-900 text-sm">{price}</p>
      </div>

      {/* Right: Image Section */}
      <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
        
        {/* Plus Button */}
        <button className="absolute bottom-2 right-2 bg-gray-900 text-white rounded-full p-2 hover:bg-gray-800 transition shadow-lg">
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
