'use client';

import { useState, useEffect } from 'react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  title: string;
}

export default function PhotoGallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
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

    const section = document.getElementById('photo-gallery');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: "https://readdy.ai/api/search-image?query=Osteopath%20performing%20craniosacral%20therapy%20on%20patient%2C%20gentle%20hands-on%20treatment%20technique%2C%20peaceful%20treatment%20room%20with%20natural%20lighting%2C%20professional%20healthcare%20setting%2C%20therapeutic%20manipulation%20of%20skull%20and%20spine%2C%20focused%20concentration%20during%20session%2C%20healing%20touch%20therapy&width=400&height=300&seq=osteo-gallery-1&orientation=landscape",
      alt: "Trattamento craniosacrale",
      category: "treatments",
      title: "Terapia Craniosacrale"
    },
    {
      id: 2,
      src: "https://readdy.ai/api/search-image?query=Osteopath%20examining%20patient%20posture%20and%20spine%20alignment%2C%20clinical%20assessment%20in%20modern%20clinic%2C%20healthcare%20professional%20evaluating%20musculoskeletal%20condition%2C%20diagnostic%20consultation%20with%20patient%20standing%2C%20professional%20medical%20examination%2C%20postural%20analysis%20session&width=400&height=300&seq=osteo-gallery-2&orientation=landscape",
      alt: "Valutazione posturale",
      category: "consultation",
      title: "Valutazione Posturale"
    },
    {
      id: 3,
      src: "https://readdy.ai/api/search-image?query=Happy%20patient%20after%20successful%20osteopathic%20treatment%2C%20smiling%20satisfied%20client%20in%20clinic%2C%20positive%20healthcare%20outcome%2C%20relaxed%20patient%20showing%20improvement%2C%20successful%20therapy%20session%20results%2C%20wellness%20and%20health%20recovery%2C%20patient%20testimonial%20moment&width=400&height=300&seq=osteo-gallery-3&orientation=landscape",
      alt: "Paziente soddisfatto",
      category: "results",
      title: "Risultati Positivi"
    },
    {
      id: 4,
      src: "https://readdy.ai/api/search-image?query=Osteopath%20performing%20spinal%20manipulation%20therapy%2C%20hands-on%20treatment%20of%20patient%20back%2C%20professional%20manual%20therapy%20technique%2C%20therapeutic%20adjustment%20of%20spine%2C%20skilled%20healthcare%20provider%20working%20on%20musculoskeletal%20system%2C%20clinical%20treatment%20session&width=400&height=300&seq=osteo-gallery-4&orientation=landscape",
      alt: "Manipolazione spinale",
      category: "treatments",
      title: "Trattamento Spinale"
    },
    {
      id: 5,
      src: "https://readdy.ai/api/search-image?query=Osteopath%20consulting%20with%20patient%20about%20treatment%20plan%2C%20professional%20healthcare%20discussion%2C%20medical%20consultation%20in%20clinic%20office%2C%20doctor%20explaining%20therapy%20options%2C%20patient%20education%20session%2C%20healthcare%20communication%20and%20planning&width=400&height=300&seq=osteo-gallery-5&orientation=landscape",
      alt: "Consulenza medica",
      category: "consultation",
      title: "Pianificazione Terapeutica"
    },
    {
      id: 6,
      src: "https://readdy.ai/api/search-image?query=Senior%20patient%20receiving%20gentle%20osteopathic%20treatment%2C%20elderly%20care%20in%20healthcare%20setting%2C%20age-appropriate%20therapeutic%20intervention%2C%20compassionate%20healthcare%20for%20older%20adults%2C%20specialized%20treatment%20for%20senior%20mobility%2C%20gentle%20healing%20touch&width=400&height=300&seq=osteo-gallery-6&orientation=landscape",
      alt: "Cura per anziani",
      category: "results",
      title: "Cura Personalizzata"
    },
    {
      id: 7,
      src: "https://readdy.ai/api/search-image?query=Osteopath%20working%20with%20sports%20athlete%20for%20injury%20recovery%2C%20athletic%20performance%20enhancement%20therapy%2C%20sports%20medicine%20treatment%20session%2C%20professional%20rehabilitation%20for%20active%20individuals%2C%20muscle%20therapy%20for%20athletic%20recovery%2C%20performance%20optimization&width=400&height=300&seq=osteo-gallery-7&orientation=landscape",
      alt: "Trattamento sportivo",
      category: "treatments",
      title: "Medicina Sportiva"
    },
    {
      id: 8,
      src: "https://readdy.ai/api/search-image?query=Modern%20osteopathic%20clinic%20interior%20with%20treatment%20tables%20and%20medical%20equipment%2C%20clean%20professional%20healthcare%20facility%2C%20contemporary%20wellness%20center%20design%2C%20organized%20therapy%20room%20setup%2C%20medical%20office%20environment%2C%20health%20clinic%20atmosphere&width=400&height=300&seq=osteo-gallery-8&orientation=landscape",
      alt: "Ambiente clinico",
      category: "clinic",
      title: "Ambiente Moderno"
    },
    {
      id: 9,
      src: "https://readdy.ai/api/search-image?query=Family%20receiving%20osteopathic%20wellness%20consultation%2C%20healthcare%20for%20all%20ages%2C%20multigenerational%20health%20support%2C%20family-centered%20healthcare%20approach%2C%20preventive%20medicine%20discussion%2C%20comprehensive%20wellness%20planning%20for%20entire%20family&width=400&height=300&seq=osteo-gallery-9&orientation=landscape",
      alt: "Assistenza familiare",
      category: "results",
      title: "Benessere Familiare"
    }
  ];

  const categories = [
    { id: 'all', name: 'Tutte le Foto', icon: 'ri-image-line' },
    { id: 'treatments', name: 'Trattamenti', icon: 'ri-hand-heart-line' },
    { id: 'consultation', name: 'Consulenze', icon: 'ri-stethoscope-line' },
    { id: 'results', name: 'Risultati', icon: 'ri-heart-pulse-line' },
    { id: 'clinic', name: 'La Clinica', icon: 'ri-building-line' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === selectedCategory);

  return (
    <section id="photo-gallery" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-green-900 mb-6">
            Il Nostro Lavoro
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Scopri come lavoriamo quotidianamente per il benessere dei nostri pazienti attraverso trattamenti personalizzati e professionali.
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className={`group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-serif text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-white text-xl"></i>
              </button>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-white font-serif text-xl">
                  {selectedImage.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
