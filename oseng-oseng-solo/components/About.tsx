import React from 'react';
import { Utensils, Coffee, Truck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Tentang Kami</span>
          <h2 className="text-4xl font-serif font-bold text-gray-900 mt-2 mb-6">Cita Rasa Asli Solo</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Oseng Oseng Solo adalah restoran lokal yang menghidangkan masakan Indonesia yang lezat, halal, dan terjangkau. 
            Kami berdedikasi untuk menyajikan makanan berkualitas untuk sarapan, makan siang, dan makan malam Anda. 
            Dengan suasana yang nyaman dan santai, kami adalah tempat yang sempurna untuk berkumpul bersama keluarga dan teman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-gray-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Utensils size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Dine In</h3>
            <p className="text-gray-500">Nikmati suasana restoran yang nyaman dan bersih bersama keluarga tercinta.</p>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Truck size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Delivery</h3>
            <p className="text-gray-500">Layanan pesan antar cepat dan hangat sampai ke depan pintu rumah Anda.</p>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Coffee size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Takeaway</h3>
            <p className="text-gray-500">Kemasan praktis dan higienis, cocok untuk bekal atau makan di rumah.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;