export default function SimilarRestaurants() {
  const restaurants = [
    { name: 'McDonald\'s', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { name: 'Papa Johns', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { name: 'KFC', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { name: 'Jollibee', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { name: 'Burger King', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
    { name: 'Shawarma', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Restaurants</h2>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {restaurants.map((restaurant, index) => (
          <div
            key={index}
            className="overflow-hidden cursor-pointer rounded-lg"
          >
            {/* Image section - fills the entire space */}
            <div className="w-full h-40 overflow-hidden flex items-center justify-center">
              <img 
                src={restaurant.image} 
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Orange bottom section with text */}
            <div className="bg-orange-500 w-full py-3 px-3 text-center">
              <p className="text-sm font-bold text-white">{restaurant.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
