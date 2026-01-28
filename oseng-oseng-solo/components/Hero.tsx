import React from 'react';
import { HERO_IMAGE } from '../constants';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transform hover:scale-105 transition-transform duration-[20s]"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 z-10"></div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-yellow-400 font-medium text-lg md:text-xl tracking-widest uppercase mb-4 animate-fade-in-up">
          Selamat Datang di
        </h2>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-fade-in-up delay-100 drop-shadow-lg">
          Oseng Oseng Solo
        </h1>
        <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Nikmati cita rasa otentik masakan Indonesia dengan suasana yang nyaman dan santai.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <button 
            onClick={() => scrollTo('menu')}
            className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-orange-700 transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
          >
            Lihat Menu <ChevronRight size={18} />
          </button>
          <button 
            onClick={() => scrollTo('location')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-all transform hover:-translate-y-1 shadow-lg"
          >
            Pesan Sekarang
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;