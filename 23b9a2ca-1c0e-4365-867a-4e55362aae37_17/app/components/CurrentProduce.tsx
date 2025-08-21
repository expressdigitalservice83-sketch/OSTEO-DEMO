'use client';

import { useState, useEffect } from 'react';

interface ProduceItem {
  id: number;
  name: string;
  description: string;
  season: string;
  storesAvailable: string;
  image: string;
  category: string;
}

export default function CurrentProduce() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('current-produce');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const produceItems: ProduceItem[] = [
    {
      id: 1,
      name: "Heritage Tomatoes",
      description: "Vine-ripened heirloom varieties bursting with flavor",
      season: "Summer Harvest",
      storesAvailable: "Available at 12 partner stores",
      image: "https://readdy.ai/api/search-image?query=Beautiful%20heritage%20heirloom%20tomatoes%20in%20various%20colors%20red%20yellow%20purple%20green%2C%20arranged%20on%20rustic%20wooden%20surface%2C%20natural%20lighting%2C%20farm%20fresh%20organic%20produce%2C%20simple%20clean%20background%2C%20professional%20food%20photography%20style%2C%20vibrant%20colors%2C%20high%20quality&width=400&height=300&seq=tomatoes-1&orientation=landscape",
      category: "vegetables"
    },
    {
      id: 2,
      name: "Wildflower Honey",
      description: "Pure, unfiltered honey from our meadow beehives",
      season: "Year Round",
      storesAvailable: "Available at 8 partner stores",
      image: "https://readdy.ai/api/search-image?query=Glass%20jar%20of%20golden%20wildflower%20honey%20with%20wooden%20honey%20dipper%2C%20honeycomb%20pieces%2C%20fresh%20wildflowers%20in%20background%2C%20warm%20natural%20lighting%2C%20rustic%20farm%20setting%2C%20amber%20golden%20colors%2C%20artisanal%20organic%20product%20photography%2C%20clean%20simple%20background&width=400&height=300&seq=honey-1&orientation=landscape",
      category: "dairy"
    },
    {
      id: 3,
      name: "Crisp Autumn Apples",
      description: "Hand-picked varieties perfect for eating and baking",
      season: "Fall Harvest",
      storesAvailable: "Available at 15 partner stores",
      image: "https://readdy.ai/api/search-image?query=Fresh%20red%20and%20green%20apples%20in%20wicker%20basket%20on%20wooden%20table%2C%20autumn%20leaves%20scattered%20around%2C%20warm%20natural%20lighting%2C%20rustic%20farm%20setting%2C%20vibrant%20apple%20colors%2C%20organic%20produce%20photography%2C%20clean%20simple%20background%2C%20harvest%20season%20atmosphere&width=400&height=300&seq=apples-1&orientation=landscape",
      category: "fruits"
    },
    {
      id: 4,
      name: "Leafy Greens Mix",
      description: "Tender kale, spinach, and arugula grown in rich soil",
      season: "Spring Growth",
      storesAvailable: "Available at 10 partner stores",
      image: "https://readdy.ai/api/search-image?query=Fresh%20mixed%20leafy%20greens%20kale%20spinach%20arugula%20in%20wooden%20bowl%2C%20dewdrops%20on%20leaves%2C%20natural%20morning%20light%2C%20organic%20farm%20produce%2C%20vibrant%20green%20colors%2C%20healthy%20vegetables%2C%20clean%20simple%20background%2C%20professional%20food%20photography&width=400&height=300&seq=greens-1&orientation=landscape",
      category: "vegetables"
    },
    {
      id: 5,
      name: "Farm Fresh Eggs",
      description: "Free-range eggs from happy hens roaming our pastures",
      season: "Year Round",
      storesAvailable: "Available at 9 partner stores",
      image: "https://readdy.ai/api/search-image?query=Fresh%20farm%20eggs%20in%20rustic%20wooden%20crate%2C%20brown%20and%20white%20eggs%2C%20straw%20bedding%2C%20natural%20lighting%2C%20farmhouse%20kitchen%20setting%2C%20warm%20earth%20tones%2C%20organic%20free%20range%20eggs%2C%20simple%20clean%20background%2C%20rural%20farm%20atmosphere&width=400&height=300&seq=eggs-1&orientation=landscape",
      category: "dairy"
    },
    {
      id: 6,
      name: "Summer Berries",
      description: "Sweet strawberries, blueberries, and raspberries",
      season: "Summer Harvest",
      storesAvailable: "Available at 11 partner stores",
      image: "https://readdy.ai/api/search-image?query=Mixed%20fresh%20berries%20strawberries%20blueberries%20raspberries%20in%20small%20wooden%20baskets%2C%20natural%20sunlight%2C%20farm%20fresh%20organic%20produce%2C%20vibrant%20berry%20colors%2C%20rustic%20presentation%2C%20clean%20simple%20background%2C%20summer%20harvest%20atmosphere&width=400&height=300&seq=berries-1&orientation=landscape",
      category: "fruits"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Produce', icon: 'ri-plant-line' },
    { id: 'fruits', name: 'Fruits', icon: 'ri-apple-line' },
    { id: 'vegetables', name: 'Vegetables', icon: 'ri-leaf-line' },
    { id: 'dairy', name: 'Dairy & More', icon: 'ri-drop-line' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? produceItems 
    : produceItems.filter(item => item.category === selectedCategory);

  return (
    <section id="current-produce" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-green-900 mb-6">
            Current Seasonal Produce
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Fresh from our fields to your neighborhood stores. Each item is carefully harvested at peak freshness.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-green-600 hover:bg-green-100'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className={category.icon}></i>
              </div>
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {item.season}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-serif text-green-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-green-700 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-600 font-medium">
                    {item.storesAvailable}
                  </span>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Now in Stores
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}