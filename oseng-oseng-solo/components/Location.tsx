import React from 'react';
import { MapPin, Clock, Car, Phone, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER, WA_LINK } from '../constants';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Info Side */}
          <div>
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Lokasi & Jam Buka</span>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mt-2 mb-8">Kunjungi Kami</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full text-primary mr-4 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">Alamat</h3>
                  <p className="text-gray-600">
                    Jl. Adi Sumarmo, Gedongan, Kec. Colomadu,<br />
                    Kabupaten Karanganyar, Jawa Tengah 57173
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full text-primary mr-4 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">Jam Operasional</h3>
                  <table className="text-gray-600 text-sm w-full max-w-xs">
                    <tbody>
                      <tr>
                        <td className="py-1 w-24">Setiap Hari</td>
                        <td className="py-1 font-medium text-gray-900">07.00 – 22.00 WIB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full text-primary mr-4 shrink-0">
                  <Car size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">Parkir</h3>
                  <p className="text-gray-600">Banyak tempat parkir tersedia (Berbayar)</p>
                </div>
              </div>

               <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full text-primary mr-4 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">Kontak</h3>
                  <div className="flex flex-col">
                    <a 
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold text-xl hover:text-orange-700 transition-colors flex items-center gap-2"
                    >
                      <MessageCircle size={20} /> {PHONE_NUMBER}
                    </a>
                    <p className="text-gray-500 text-sm">Hubungi kami via WhatsApp untuk reservasi atau pesanan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border-4 border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.244498308432!2d110.76856731477792!3d-7.534887994566378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a145012345678%3A0x123456789abcdef!2sJl.%20Adi%20Sumarmo%2C%20Gedongan%2C%20Kec.%20Colomadu%2C%20Kabupaten%20Karanganyar%2C%20Jawa%20Tengah%2057173!5e0!3m2!1sen!2sid!4v1645600000000!5m2!1sen!2sid"
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy"
              title="Lokasi Oseng Oseng Solo"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;