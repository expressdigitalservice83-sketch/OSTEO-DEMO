'use client';

import { useState, useEffect } from 'react';

interface Store {
  id: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  availableItems: string[];
  distance: string;
  type: string;
}

export default function StoreLocator() {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('store-locator');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const stores: Store[] = [
    {
      id: 1,
      name: "Green Valley Market",
      address: "123 Main Street",
      city: "Farmington, NY 14425",
      phone: "(585) 555-0123",
      availableItems: ["Heritage Tomatoes", "Leafy Greens", "Farm Fresh Eggs", "Wildflower Honey"],
      distance: "2.4 miles",
      type: "Organic Market"
    },
    {
      id: 2,
      name: "Riverside Grocery",
      address: "456 Oak Avenue",
      city: "Victor, NY 14564",
      phone: "(585) 555-0456",
      availableItems: ["Autumn Apples", "Summer Berries", "Wildflower Honey", "Leafy Greens"],
      distance: "3.7 miles",
      type: "Community Store"
    },
    {
      id: 3,
      name: "Harvest Fresh Foods",
      address: "789 Elm Street",
      city: "Canandaigua, NY 14424",
      phone: "(585) 555-0789",
      availableItems: ["Heritage Tomatoes", "Farm Fresh Eggs", "Autumn Apples", "Summer Berries"],
      distance: "5.2 miles",
      type: "Specialty Grocer"
    },
    {
      id: 4,
      name: "Natural Choice Market",
      address: "321 Pine Road",
      city: "Geneva, NY 14456",
      phone: "(585) 555-0321",
      availableItems: ["Wildflower Honey", "Leafy Greens", "Heritage Tomatoes", "Farm Fresh Eggs"],
      distance: "6.8 miles",
      type: "Health Food Store"
    },
    {
      id: 5,
      name: "Farm to Table Co-op",
      address: "654 Maple Lane",
      city: "Honeoye, NY 14471",
      phone: "(585) 555-0654",
      availableItems: ["Summer Berries", "Autumn Apples", "Wildflower Honey", "Leafy Greens"],
      distance: "8.1 miles",
      type: "Community Co-op"
    }
  ];

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="store-locator" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-green-900 mb-6">
            Find Our Produce Near You
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Visit our trusted partner stores to find the freshest seasonal produce from our farm.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by store name or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pl-12 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                  />
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                    <i className="ri-search-line text-green-500"></i>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredStores.map((store) => (
                  <div
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedStore?.id === store.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-green-100 hover:border-green-300 hover:bg-green-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-serif text-green-900 text-lg mb-1">
                          {store.name}
                        </h3>
                        <p className="text-green-600 text-sm mb-1">
                          {store.type}
                        </p>
                        <p className="text-green-700 text-sm">
                          {store.address}, {store.city}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-600 font-semibold text-sm">
                          {store.distance}
                        </p>
                        <div className="w-6 h-6 flex items-center justify-center mt-1">
                          <i className="ri-map-pin-line text-green-500"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="h-64 bg-green-100 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46924.54317819425!2d-77.2839!3d42.8375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d0e8c3f5d5d5d5%3A0x5d5d5d5d5d5d5d5d!2sFarmington%2C%20NY!5e0!3m2!1sen!2sus!4v1643723456789!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-t-2xl"
                />
              </div>
              
              {selectedStore && (
                <div className="p-6">
                  <h3 className="font-serif text-green-900 text-xl mb-2">
                    {selectedStore.name}
                  </h3>
                  <p className="text-green-600 text-sm mb-3">
                    {selectedStore.type}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-map-pin-line text-green-500"></i>
                    </div>
                    <p className="text-green-700 text-sm">
                      {selectedStore.address}, {selectedStore.city}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-phone-line text-green-500"></i>
                    </div>
                    <p className="text-green-700 text-sm">
                      {selectedStore.phone}
                    </p>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-green-900 mb-2">
                      Available Items:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStore.availableItems.map((item, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
                    Get Directions
                  </button>
                </div>
              )}
              
              {!selectedStore && (
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-store-line text-green-600 text-2xl"></i>
                  </div>
                  <h3 className="font-serif text-green-900 text-lg mb-2">
                    Select a Store
                  </h3>
                  <p className="text-green-700 text-sm">
                    Choose a store from the list to see available items and get directions.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}