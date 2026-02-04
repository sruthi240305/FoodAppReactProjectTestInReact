import { Plus } from 'lucide-react';

export default function OffersSection() {
  const offers = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=300&h=300&fit=crop",
      restaurant: "McDonald's East London",
      title: "First Order Discount",
      discount: "-20%"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=300&h=300&fit=crop",
      restaurant: "McDonald's East London",
      title: "Vegan Discount",
      discount: "-20%"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=300&fit=crop",
      restaurant: "McDonald's East London",
      title: "Free ice Cream Offer",
      discount: "-100%"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div key={offer.id} className="relative rounded-lg overflow-hidden group cursor-pointer">
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={offer.image} 
                alt={offer.title}
                className="w-full h-full object-cover"
              />
              
              {/* Discount Badge - Top Right Corner */}
              <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-md flex items-center justify-center">
                <span className="text-sm font-bold">{offer.discount}</span>
              </div>

              {/* Dark Overlay at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent h-32"></div>

              {/* Content at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
                <div>
                  <p className="text-orange-400 text-xs font-semibold">{offer.restaurant}</p>
                  <h3 className="text-white font-bold text-base mt-1">{offer.title}</h3>
                </div>

                {/* Plus Button */}
                <button className="bg-white rounded-full p-2 hover:bg-orange-500 hover:text-white transition flex-shrink-0">
                  <Plus size={24} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
