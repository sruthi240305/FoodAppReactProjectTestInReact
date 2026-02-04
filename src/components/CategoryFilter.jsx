export default function CategoryFilter() {
  const categories = [
    'OFFERS',
    'Burgers',
    'Fries',
    'Drinks',
    'Desserts',
    'Breakfast',
    'Salads',
    'Combo Meals',
    'Snacks',
    'Other'
  ];

  return (
    <section className="bg-orange-500">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-5 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition ${
                category === 'OFFERS'
                  ? 'bg-white text-orange-500'
                  : 'bg-orange-600 text-white hover:bg-orange-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
