import React from 'react';
import { ARTICLES } from '../constants';
import { Calendar, User } from 'lucide-react';

const Articles: React.FC = () => {
  return (
    <section id="articles" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Artikel & Berita</span>
          <h2 className="text-4xl font-serif font-bold text-gray-900 mt-2">Cerita Dapur Kami</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <article key={article.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {article.date}</span>
                  <span className="flex items-center"><User size={14} className="mr-1" /> {article.author}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary cursor-pointer transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">
                  {article.excerpt}
                </p>
                <button className="text-primary font-semibold text-sm hover:underline self-start">
                  Baca Selengkapnya
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;