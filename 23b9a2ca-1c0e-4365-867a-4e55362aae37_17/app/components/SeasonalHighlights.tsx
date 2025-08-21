
'use client';

import { useState, useEffect } from 'react';

interface HighlightItem {
  id: number;
  title: string;
  description: string;
  season: string;
  image: string;
  features: string[];
}

export default function SeasonalHighlights() {
  const [currentIndex, setCurrentIndex] = useState(0);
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

    const section = document.getElementById('seasonal-highlights');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % highlights.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const highlights: HighlightItem[] = [
    {
      id: 1,
      title: "Autumn Apples",
      description: "Picked at peak ripeness from our century-old orchards. Each apple is carefully selected for its perfect balance of sweetness and tartness.",
      season: "Fall Harvest",
      image: "https://readdy.ai/api/search-image?query=Beautiful%20red%20apples%20hanging%20on%20tree%20branches%20in%20autumn%20orchard%2C%20golden%20sunlight%20filtering%20through%20leaves%2C%20close-up%20view%20of%20perfect%20ripe%20apples%2C%20warm%20fall%20colors%2C%20natural%20farm%20setting%2C%20professional%20photography%2C%20rich%20details%2C%20harvest%20season%20atmosphere&width=800&height=600&seq=apple-highlight&orientation=landscape",
      features: ["Hand-picked daily", "6 heirloom varieties", "Perfect for baking", "Available October-December"]
    },
    {
      id: 2,
      title: "Summer Berries",
      description: "Sweet, juicy berries bursting with flavor. Our berry patches are tended with care to ensure each fruit reaches its full potential.",
      season: "Summer Harvest",
      image: "https://readdy.ai/api/search-image?query=Fresh%20strawberries%20growing%20on%20plants%20in%20summer%20garden%2C%20ripe%20red%20berries%20with%20green%20leaves%2C%20morning%20dewdrops%2C%20natural%20sunlight%2C%20organic%20berry%20farm%2C%20vibrant%20colors%2C%20healthy%20fruit%20growing%2C%20agricultural%20photography%2C%20clean%20simple%20background&width=800&height=600&seq=berry-highlight&orientation=landscape",
      features: ["Pesticide-free", "Picked at sunrise", "High in antioxidants", "Available June-August"]
    },
    {
      id: 3,
      title: "Winter Greens",
      description: "Hardy leafy greens that thrive in cooler weather. Our greenhouse extends the growing season while maintaining incredible flavor.",
      season: "Winter Growth",
      image: "https://readdy.ai/api/search-image?query=Fresh%20green%20leafy%20vegetables%20growing%20in%20greenhouse%20during%20winter%2C%20healthy%20kale%20and%20spinach%20plants%2C%20controlled%20environment%20farming%2C%20natural%20lighting%2C%20organic%20produce%2C%20vibrant%20green%20colors%2C%20sustainable%20agriculture%2C%20professional%20photography&width=800&height=600&seq=greens-highlight&orientation=landscape",
      features: ["Greenhouse grown", "Rich in nutrients", "Cold-hardy varieties", "Available year-round"]
    },
    {
      id: 4,
      title: "Spring Asparagus",
      description: "Tender spears that mark the beginning of our growing season. Each stalk is harvested at the perfect moment for optimal flavor.",
      season: "Spring Growth",
      image: "https://readdy.ai/api/search-image?query=Fresh%20green%20asparagus%20spears%20growing%20from%20soil%20in%20spring%20field%2C%20morning%20sunlight%2C%20young%20tender%20shoots%2C%20organic%20vegetable%20farming%2C%20natural%20growth%2C%20earth%20tones%2C%20agricultural%20photography%2C%20clean%20simple%20background%2C%20spring%20season%20atmosphere&width=800&height=600&seq=asparagus-highlight&orientation=landscape",
      features: ["First harvest of spring", "Cut fresh daily", "Tender and sweet", "Available April-June"]
    }
  ];

  return (
    <section id="seasonal-highlights" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-green-900 mb-6">
            Seasonal Highlights
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Discover what makes each season special at our farm. From spring's first tender shoots to winter's hearty greens.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl bg-green-50 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-96">
              <div className="relative overflow-hidden">
                <img
                  src={highlights[currentIndex].image}
                  alt={highlights[currentIndex].title}
                  className="w-full h-full object-cover object-top transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:from-transparent lg:to-black/20"></div>
              </div>

              <div className="p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {highlights[currentIndex].season}
                  </span>
                </div>

                <h3 className="text-4xl font-serif text-green-900 mb-6">
                  {highlights[currentIndex].title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {highlights[currentIndex].description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {highlights[currentIndex].features.map((feature, featureIndex) => (
                    <span key={featureIndex} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-3">
            {highlights.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  index === currentIndex ? 'bg-green-600' : 'bg-green-200 hover:bg-green-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + highlights.length) % highlights.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <i className="ri-arrow-left-line text-green-600 text-xl"></i>
          </button>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % highlights.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <i className="ri-arrow-right-line text-green-600 text-xl"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
