'use client';

import { useState, useEffect } from 'react';

export default function AboutFarm() {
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

    const section = document.getElementById('about-farm');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const farmValues = [
    {
      icon: 'ri-leaf-line',
      title: 'Sustainable Practices',
      description: 'We use regenerative farming methods that enrich the soil and promote biodiversity, ensuring healthy produce for generations to come.'
    },
    {
      icon: 'ri-heart-line',
      title: 'Family Tradition',
      description: 'Three generations of farming expertise, passed down through our family, with each generation adding their own innovations and care.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Quality Standards',
      description: 'Every harvest meets our rigorous quality standards. We hand-select only the finest produce for our partner stores.'
    },
    {
      icon: 'ri-community-line',
      title: 'Community First',
      description: 'Supporting local stores and communities is at the heart of what we do. We believe in building lasting relationships with our neighbors.'
    }
  ];

  return (
    <section id="about-farm" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <h2 className="text-4xl lg:text-5xl font-serif text-green-900 mb-6">
              About Our Farm
            </h2>
            <p className="text-lg text-green-700 mb-8 leading-relaxed">
              For over sixty years, our family has been cultivating the finest produce using time-honored techniques combined with modern sustainable practices. We believe that great food starts with great soil, and we're committed to nurturing both.
            </p>
            <p className="text-lg text-green-700 mb-8 leading-relaxed">
              Every morning, we walk our fields with the same passion our grandparents had. We know each plant, each season, and each harvest brings its own unique character and flavor profile.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-green-600 text-2xl"></i>
              </div>
              <div>
                <h4 className="font-serif text-green-900 text-lg">Sarah & Michael Thompson</h4>
                <p className="text-green-600">Third Generation Farmers</p>
              </div>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Smiling%20farmers%20couple%20in%20their%2040s%20standing%20in%20lush%20green%20vegetable%20garden%2C%20wearing%20work%20clothes%20and%20sun%20hats%2C%20holding%20fresh%20harvested%20vegetables%2C%20warm%20golden%20hour%20lighting%2C%20rural%20farm%20setting%2C%20authentic%20documentary%20style%20photography%2C%20natural%20expressions%2C%20rich%20earth%20tones%20and%20greens&width=600&height=400&seq=farmers-1&orientation=landscape"
                alt="Farm owners"
                className="w-full h-96 object-cover object-top rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
        
        <div className="mt-20">
          <h3 className="text-3xl font-serif text-green-900 text-center mb-12">
            Our Commitment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {farmValues.map((value, index) => (
              <div
                key={index}
                className={`text-center p-6 rounded-xl bg-green-50 hover:bg-green-100 transition-all duration-300 transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${value.icon} text-white text-2xl`}></i>
                </div>
                <h4 className="font-serif text-green-900 text-xl mb-3">
                  {value.title}
                </h4>
                <p className="text-green-700 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}