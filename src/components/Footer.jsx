import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 rounded-t-[3rem] mt-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-yellow to-primary-pink flex items-center justify-center text-white font-baloo font-bold text-2xl">
                S
              </div>
              <span className="font-baloo font-bold text-2xl text-white">
                Shreem Shakthi
              </span>
            </div>
            <p className="font-inter text-sm leading-relaxed text-slate-400">
              Where little minds blossom with joy, creativity, and confidence. A premium play school and day care nurturing happy minds.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-pink transition-colors text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-blue transition-colors text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-baloo font-bold text-xl text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 font-nunito font-bold">
              <li><a href="#about" className="hover:text-primary-yellow transition-colors">About Us</a></li>
              <li><a href="#programs" className="hover:text-primary-yellow transition-colors">Our Programs</a></li>
              <li><a href="#activities" className="hover:text-primary-yellow transition-colors">Activities</a></li>
              <li><a href="#gallery" className="hover:text-primary-yellow transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-primary-yellow transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-baloo font-bold text-xl text-white mb-6">Programs</h4>
            <ul className="space-y-4 font-nunito font-bold">
              <li><a href="#programs" className="hover:text-primary-pink transition-colors">Play Group</a></li>
              <li><a href="#programs" className="hover:text-primary-pink transition-colors">Nursery</a></li>
              <li><a href="#programs" className="hover:text-primary-pink transition-colors">Day Care</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-baloo font-bold text-xl text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 font-inter text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary-yellow shrink-0 mt-1" />
                <span>#38-15/11, Vinobhanagar, Vayupuri, Sainikpuri, Hyderabad – 500094</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary-blue shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919160502596" className="hover:text-white transition-colors">+91 91605 02596</a>
                  <a href="tel:+919985267601" className="hover:text-white transition-colors">+91 99852 67601</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary-pink shrink-0" />
                <a href="mailto:info@shreemshakthi.com" className="hover:text-white transition-colors">info@shreemshakthi.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm font-inter text-slate-500">
          <p>© {new Date().getFullYear()} Shreem Shakthi Play School & Day Care. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
