import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-primary-pink/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-40 -right-20 w-[500px] h-[500px] bg-primary-blue/10 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="Get in Touch" 
          subtitle="We'd love to hear from you. Reach out to schedule a visit or ask any questions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 max-w-6xl mx-auto">
          
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full bg-white border-none shadow-xl shadow-slate-200/50 p-8 md:p-12 rounded-[2.5rem]">
              <h3 className="font-baloo font-bold text-3xl text-slate-800 mb-8">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary-yellow/20 flex items-center justify-center text-primary-yellow group-hover:bg-primary-yellow group-hover:text-white transition-colors shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-nunito font-bold text-xl text-slate-800 mb-2">Address</h4>
                    <p className="text-slate-600 font-inter leading-relaxed">
                      #38-15/11, Vinobhanagar,<br />
                      Vayupuri, Sainikpuri,<br />
                      Hyderabad – 500094
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary-blue/20 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-nunito font-bold text-xl text-slate-800 mb-2">Phone Numbers</h4>
                    <p className="text-slate-600 font-inter leading-relaxed flex flex-col">
                      <a href="tel:+919160502596" className="hover:text-primary-royal transition-colors">+91 91605 02596</a>
                      <a href="tel:+919985267601" className="hover:text-primary-royal transition-colors">+91 99852 67601</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary-pink/20 flex items-center justify-center text-primary-pink group-hover:bg-primary-pink group-hover:text-white transition-colors shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-nunito font-bold text-xl text-slate-800 mb-2">Email</h4>
                    <p className="text-slate-600 font-inter leading-relaxed">
                      <a href="mailto:info@shreemshakthi.com" className="hover:text-primary-royal transition-colors">info@shreemshakthi.com</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Minimal map placeholder */}
              <div className="mt-12 h-48 w-full bg-slate-100 rounded-2xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGVsbGlwc2UgY3g9IjIwIiBjeT0iMjAiIHJ4PSIyIiByeT0iMiIgZmlsbD0iI2RjZWNlZiIvPjwvc3ZnPg==')] opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button variant="outline" className="bg-white/80 backdrop-blur-sm pointer-events-none">
                    View on Google Maps
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full bg-white border border-slate-100 shadow-xl shadow-slate-200/50 p-8 md:p-12 rounded-[2.5rem]">
              <h3 className="font-baloo font-bold text-3xl text-slate-800 mb-8">Send a Message</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-nunito font-bold text-slate-700 mb-2">Parent's Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-yellow focus:ring-4 focus:ring-primary-yellow/20 outline-none transition-all font-inter"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-nunito font-bold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/20 outline-none transition-all font-inter"
                      placeholder="Your phone number"
                    />
                  </div>
                  <div>
                    <label htmlFor="childAge" className="block text-sm font-nunito font-bold text-slate-700 mb-2">Child's Age</label>
                    <input 
                      type="text" 
                      id="childAge" 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-pink focus:ring-4 focus:ring-primary-pink/20 outline-none transition-all font-inter"
                      placeholder="E.g., 3 years"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-nunito font-bold text-slate-700 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows="4"
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-royal focus:ring-4 focus:ring-primary-royal/20 outline-none transition-all font-inter resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <Button className="w-full gap-2 py-4 text-lg">
                  <Send size={20} />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
