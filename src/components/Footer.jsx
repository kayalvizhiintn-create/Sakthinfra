import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Share2, Link as LinkIcon, Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0d1b2a] pt-20 pb-10 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="footer-section">
          <h3 className="text-white text-lg font-bold mb-6">Corporate Office</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            360/27, PSG Mill Premises, covai Main Road, Perundurai – 638 052,<br /> Tamil Nadu, India
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-orange hover:border-accent-orange transition-all duration-300">
              <MessageCircle size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-orange hover:border-accent-orange transition-all duration-300">
              <Share2 size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-orange hover:border-accent-orange transition-all duration-300">
              <LinkIcon size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-orange hover:border-accent-orange transition-all duration-300">
              <Globe size={18} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">About</Link></li>
            <li><Link to="/capabilities" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Capabilities</Link></li>
            <li><Link to="/products" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Products</Link></li>
            <li><Link to="/contact" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="text-white text-lg font-bold mb-6">Services</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Spinning Technology</a></li>
            <li><a href="#" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Knitting Systems</a></li>
            <li><a href="#" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Fabric Processing</a></li>
            <li><a href="#" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Design Studio</a></li>
            <li><a href="#" className="text-gray-400 text-sm hover:text-accent-orange transition-colors">Quality Testing</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="text-white text-lg font-bold mb-6">Contact</h3>
          <ul className="space-y-4">
            <li>
              <a href="mailto:info@sakthiinfra.com" className="flex items-center gap-3 text-gray-400 text-sm hover:text-accent-orange transition-colors">
                <Mail size={16} /> info@sakthiinfra.com
              </a>
            </li>
            <li>
              <a href="tel:+914294225374" className="flex items-center gap-3 text-gray-400 text-sm hover:text-accent-orange transition-colors">
                <Phone size={16} /> +91 4294 225374 – 77
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-section lg:col-span-1">
          <h3 className="text-white text-lg font-bold mb-6">Location</h3>
          <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-md">
            <iframe
              src="https://maps.google.com/maps?q=Sakthi%20Infra%20Tex%20Pvt%20Ltd%2C%20360%2F27%2C%20PSG%20MILL%20PREMISES%2C%20KOVAI%20MAIN%20ROAD%2C%20Perundurai%2C%20Tamil%20Nadu%20638052%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%" height="160" style={{ border: 0, display: 'block' }} allowFullScreen="" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Sakthi Infra Tex. All rights reserved. | <a href="#" className="hover:text-white">Privacy Policy</a> | <a href="#" className="hover:text-white">Terms of Service</a></p>
        <p>Crafted by <a href="https://www.navanalatech.com/" className="text-gray-400 font-semibold hover:text-accent-orange transition-colors">Navanala Technologies</a></p>
      </div>
    </footer>
  );
};

export default Footer;
