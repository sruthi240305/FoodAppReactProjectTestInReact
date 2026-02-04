import { Star, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: 'St Gix',
      location: 'South London',
      rating: 5,
      date: '24th September, 2023',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: 'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald\'s standard - hot and satisfying.'
    },
    {
      name: 'St Gix',
      location: 'South London',
      rating: 5,
      date: '24th September, 2023',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald\'s standard - hot and satisfying.'
    },
    {
      name: 'St Gix',
      location: 'South London',
      rating: 5,
      date: '24th September, 2023',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: 'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald\'s standard - hot and satisfying.'
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const visibleReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length]
  ];

  return (
    <section className="bg-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Customer Reviews</h2>
          <div className="flex gap-3">
            <button 
              onClick={handlePrev}
              className="bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={handleNext}
              className="bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {visibleReviews.map((review, index) => (
            <div key={index} className="bg-white p-6">
              {/* Header with profile and info */}
              <div className="flex gap-4 mb-4">
                <img 
                  src={review.image} 
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{review.name}</p>
                  <p className="text-sm text-orange-500 font-semibold">{review.location}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="text-orange-500" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-600">
                    <Calendar size={14} />
                    <span>{review.date}</span>
                  </div>
                </div>
              </div>
              
              {/* Review text */}
              <p className="text-sm text-gray-700 leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>

        {/* Rating Summary - Centered */}
        <div className="text-center">
          <p className="text-7xl font-bold text-gray-900 mb-4">3.4</p>
          <div className="flex gap-1 justify-center mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="currentColor" className={i < 3 ? 'text-orange-500' : 'text-gray-300'} />
            ))}
          </div>
          <p className="text-sm text-gray-600">1,360 reviews</p>
        </div>
      </div>
    </section>
  );
}
