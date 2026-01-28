import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { LOGO_IMAGE, PHONE_NUMBER, WA_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
             <img 
              src={LOGO_IMAGE} 
              alt="Logo Footer" 
              className="h-12 w-12 rounded-full border border-gray-600"
            />
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white leading-tight">Oseng Oseng Solo</span>
              <a 
                href={WA_LINK} 
                target="_blank" 
                rel="noreferrer" 
                className="text-xs text-primary hover:text-orange-400 flex items-center gap-1 mt-1 transition-colors"
              >
                <MessageCircle size={12} /> {PHONE_NUMBER}
              </a>
            </div>
          </div>

          <div className="flex space-x-6">
            <a 
              href="https://www.instagram.com/osengosengsolo/" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://web.facebook.com/osengosengsolo/" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Oseng Oseng Solo. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;