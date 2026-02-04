import { MapPin, Phone, Clock } from 'lucide-react';

export default function InfoSections() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-6">
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid md:grid-cols-3 divide-x divide-gray-200">
          
          {/* Delivery Information */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={24} className="text-orange-500 flex-shrink-0" />
              <h3 className="font-bold text-gray-900 text-lg">Delivery Information</h3>
            </div>
            <ul className="space-y-2 text-base text-gray-700 leading-relaxed">
              <li><strong>Monday:</strong> 12:00 AM–3:00 AM, 8:00 AM–3:00 AM</li>
              <li><strong>Tuesday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Wednesday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Thursday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Friday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Saturday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Sunday:</strong> 8:00 AM–12:00 AM</li>
              <li><strong>Estimated time until delivery:</strong> 20 min</li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Phone size={24} className="text-orange-500 flex-shrink-0" />
              <h3 className="font-bold text-gray-900 text-lg">Contact Information</h3>
            </div>
            <div className="space-y-2 text-base text-gray-700 leading-relaxed">
              <p>
                If you have allergies or other dietary restrictions, please contact the restaurant. The restaurant will provide food-specific information upon request.
              </p>
              <div>
                <span className="font-semibold block mb-1">Phone number</span>
                +934443-43
              </div>
              <div>
                <span className="font-semibold block mb-1">Website</span>
                <a href="http://mcdonalds.uk/" className="text-orange-500 hover:underline">
                  http://mcdonalds.uk/
                </a>
              </div>
            </div>
          </div>

          {/* Operational Times */}
          <div className="p-5 bg-gray-900 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={24} className="text-orange-500 flex-shrink-0" />
              <h3 className="font-bold text-lg">Operational Times</h3>
            </div>
            <ul className="space-y-2 text-base leading-relaxed">
              <li><strong>Monday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Tuesday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Wednesday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Thursday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Friday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Saturday:</strong> 8:00 AM–3:00 AM</li>
              <li><strong>Sunday:</strong> 8:00 AM–3:00 AM</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
