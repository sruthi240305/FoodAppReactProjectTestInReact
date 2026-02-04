import { MapPin, Phone, Globe } from 'lucide-react';

export default function LocationMap() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="relative w-full h-[500px] rounded-lg overflow-hidden">
        {/* Map */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.4394127151046!2d-0.08726292346940544!3d51.50480907163391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409e0!2sMcDonald's!5e0!3m2!1sen!2suk!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>

        {/* Info Card Overlay */}
        <div className="absolute top-6 left-6 bg-gray-900 text-white p-5 rounded-lg shadow-lg max-w-xs">
          <h3 className="text-xl font-bold mb-1">McDonald's</h3>
          <p className="text-orange-400 text-sm mb-4">South London</p>
          
          <div className="space-y-3">
            {/* Address */}
            <div className="flex gap-3">
              <MapPin size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-200">Foodley B1, London Bridge, London SE1 2TZ, United Kingdom</p>
            </div>

            {/* Phone */}
            <div className="flex gap-3">
              <Phone size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-200">+934443-43</p>
            </div>

            {/* Website */}
            <div className="flex gap-3">
              <Globe size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
              <a href="http://mcdonalds.uk/" className="text-sm text-orange-400 hover:text-orange-300 break-all">
                http://mcdonalds.uk/
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
