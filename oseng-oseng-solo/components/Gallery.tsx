import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { GalleryItem } from '../types';
import { X, ZoomIn } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Galeri</span>
          <h2 className="text-4xl font-serif font-bold text-gray-900 mt-2">Suasana & Hidangan</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((item, index) => (
            <div 
              key={item.id} 
              className={`relative group cursor-pointer overflow-hidden rounded-lg ${index === 0 ? 'col-span-2 row-span-2' : ''}`}
              onClick={() => setSelectedImage(item)}
            >
              <img 
                src={item.src} 
                alt={item.alt} 
                className="w-full h-full object-cover min-h-[200px] md:min-h-[250px] transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ZoomIn className="text-white w-10 h-10" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors bg-white/10 p-2 rounded-full"
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl max-h-[90vh] overflow-hidden rounded-lg">
             <img 
              src={selectedImage.src} 
              alt={selectedImage.alt} 
              className="w-full h-full object-contain max-h-[85vh]"
            />
            <p className="text-center text-white mt-4 font-medium">{selectedImage.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;