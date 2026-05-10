import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { PhoneCall, MessageCircle, Calendar } from 'lucide-react';

export function Admissions() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-royal via-primary-blue to-teal-400" />
      
      {/* Animated stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{ 
              duration: 2 + Math.random() * 2, 
              repeat: Infinity,
              delay: Math.random() * 2 
            }}
            className="absolute text-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >
            ★
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-[3rem] p-10 md:p-16 text-center text-white shadow-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-6 py-2 rounded-full bg-white/20 border border-white/30 font-nunito font-bold text-sm tracking-widest uppercase">
              Admissions Open 2026-27
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold font-baloo mb-6 leading-tight">
              Begin Your Child’s Beautiful Learning Journey Today
            </h2>
            
            <p className="text-lg md:text-xl font-inter text-blue-50 mb-12 max-w-2xl mx-auto">
              Give your child the perfect environment to learn, grow, explore, and shine with confidence. We welcome parents to visit our school.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto gap-2 text-slate-900 bg-white hover:bg-slate-50">
                <PhoneCall size={20} />
                Call Now
              </Button>
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-green-500 hover:bg-green-600 text-white shadow-[0_4px_14px_0_rgba(34,197,94,0.39)]">
                <MessageCircle size={20} />
                WhatsApp Us
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 border-white text-white hover:bg-white hover:text-primary-royal">
                <Calendar size={20} />
                Schedule Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
