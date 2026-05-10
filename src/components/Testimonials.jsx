import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Although it is a small setup, the faculty is very supportive. They give timely feedback to parents on the child’s progress. I love it.",
    author: "Parent Review",
    rating: 5
  },
  {
    text: "It’s a very good school.",
    author: "Parent Review",
    rating: 5
  },
  {
    text: "We appreciate the caring atmosphere, supportive teachers, and personal attention provided to every child at Shreem Shakthi Play School.",
    author: "Parent Review",
    rating: 5
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-pink-50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="What Parents Say" 
          subtitle="Real reviews from our happy parents."
        />

        <div className="max-w-4xl mx-auto mt-16 relative">
          
          <div className="relative h-[300px] md:h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute w-full"
              >
                <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl shadow-slate-200/50 rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden">
                  <Quote size={80} className="absolute -top-4 -left-4 text-primary-yellow/20" />
                  
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={24} className="fill-primary-yellow text-primary-yellow" />
                    ))}
                  </div>
                  
                  <p className="text-xl md:text-2xl font-nunito text-slate-700 italic leading-relaxed mb-8 relative z-10">
                    "{testimonials[currentIndex].text}"
                  </p>
                  
                  <h4 className="font-baloo font-bold text-lg text-primary-royal">
                    — {testimonials[currentIndex].author}
                  </h4>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-slate-400 hover:text-primary-royal hover:shadow-lg transition-all"
            >
              <ChevronLeft size={28} />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-slate-400 hover:text-primary-royal hover:shadow-lg transition-all"
            >
              <ChevronRight size={28} />
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}
