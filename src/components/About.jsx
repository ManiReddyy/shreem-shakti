import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-primary-blue/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] bg-primary-yellow/5 rounded-full blur-[80px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <div className="order-2 lg:order-1">
            <SectionHeading 
              title="Welcome to Shreem Shakthi" 
              subtitle="Where little minds blossom with joy, creativity, and confidence."
              align="left"
            />
            
            <div className="space-y-6 text-slate-600 font-inter text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
              >
                Located in the heart of Vayupuri, Sainikpuri, Hyderabad, Shreem Shakthi Play School & Day Care is a trusted preschool dedicated to creating joyful early learning experiences for children.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                We believe that the first few years of a child’s life are the most important in shaping their confidence, creativity, communication, and overall personality. Our school is thoughtfully designed to provide a caring and engaging atmosphere where children feel safe, supported, and inspired to learn naturally.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Every child is unique, and our caring faculty ensures that each little learner receives personal attention, encouragement, and guidance throughout their learning journey.
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-yellow/20 flex items-center justify-center text-primary-royal font-bold text-xl">
                  ✓
                </div>
                <span className="font-nunito font-bold text-slate-700">Joyful Learning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-pink/20 flex items-center justify-center text-primary-pink font-bold text-xl">
                  ✓
                </div>
                <span className="font-nunito font-bold text-slate-700">Caring Faculty</span>
              </div>
            </motion.div>
          </div>

          {/* Image/Visual Side */}
          <div className="order-1 lg:order-2 relative h-[500px] lg:h-[600px] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 bg-gradient-to-br from-primary-peach to-primary-yellow/40 rounded-[3rem] rotate-3"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="absolute inset-0 bg-white rounded-[3rem] -rotate-3 overflow-hidden shadow-xl"
            >
              <div className="w-full h-full bg-slate-100 flex items-center justify-center relative overflow-hidden">
                {/* Fallback pattern since we don't have images */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#6BCBFF 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
                
                {/* Simulated image content */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-48 h-48 bg-primary-pink/30 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white shadow-lg absolute top-10 right-10"
                />
                <motion.div 
                  animate={{ y: [10, -10, 10] }} 
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-64 h-64 bg-primary-yellow/40 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white shadow-lg absolute bottom-10 left-10"
                />
                
                <h3 className="font-baloo text-3xl text-primary-royal/50 z-10">Happy Learning Environment</h3>
              </div>
            </motion.div>
            
            {/* Floating Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -right-6 bottom-20 z-20"
            >
              <Card glass className="p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🌟</div>
                  <div>
                    <h4 className="font-baloo font-bold text-xl text-slate-800">Our Mission</h4>
                    <p className="text-sm text-slate-600 font-inter mt-1">To nurture young minds in a safe and joyful environment.</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
