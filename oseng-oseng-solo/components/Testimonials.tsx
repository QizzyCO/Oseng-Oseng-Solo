import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="text-primary-light text-yellow-400 font-bold tracking-wider uppercase text-sm">Testimoni</span>
          <h2 className="text-4xl font-serif font-bold mt-2">Apa Kata Mereka?</h2>
          <div className="flex justify-center items-center mt-4 space-x-2">
            <span className="text-2xl font-bold">4.0</span>
            <div className="flex text-yellow-400">
              {[...Array(4)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
              <Star fill="none" stroke="currentColor" size={20} />
            </div>
            <span className="text-gray-400 text-sm">(210 Ulasan)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
              <Quote className="text-yellow-400 w-8 h-8 mb-4 opacity-50" />
              <p className="text-gray-200 mb-6 italic">"{item.comment}"</p>
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;