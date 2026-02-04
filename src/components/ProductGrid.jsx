import ProductCard from './ProductCard';

export default function ProductGrid() {
  const products = {
    Burgers: [
      { name: 'Royal Cheese Burger with extra Fries', price: 'GBP 23.10', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: '1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Fresh burger with premium toppings and sauce' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Delicious blend of fresh ingredients' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Delicious blend of fresh ingredients' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Fresh burger with premium toppings and sauce' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Delicious blend of fresh ingredients' },
    ],
    Fries: [
      { name: 'Crispy Fries with Sauce', price: 'GBP 5.50', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Golden crispy fries with special sauce' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Perfectly cooked fries with seasoning' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Hot and crispy straight from the fryer' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Hot and crispy straight from the fryer' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Perfectly cooked fries with seasoning' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Hot and crispy straight from the fryer' },
    ],
    'Cold Drinks': [
      { name: 'Coca Cola 330ml', price: 'GBP 2.50', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Refreshing cold cola with ice' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Fresh and chilled beverage' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Premium cold drink selection' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Premium cold drink selection' },
      { name: 'The classico No 2', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Fresh and chilled beverage' },
      { name: 'The classico No 3', price: 'GBP 21.00', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop', description: 'Premium cold drink selection' },
    ],
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      {Object.entries(products).map(([category, items]) => (
        <div key={category} className="mb-12">
          <h2 className="text-3xl font-bold text-orange-500 mb-6">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product, index) => (
              <ProductCard
                key={index}
                name={product.name}
                price={product.price}
                image={product.image}
                description={product.description}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
