import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Sun, Users, Puzzle, Music, Coffee, Palette, BookOpen, Smile, Moon } from 'lucide-react';

const timeline = [
  { title: "Welcome & Free Play", icon: <Sun size={20} /> },
  { title: "Circle Time Interaction", icon: <Users size={20} /> },
  { title: "Learning Activities", icon: <Puzzle size={20} /> },
  { title: "Music & Rhymes", icon: <Music size={20} /> },
  { title: "Snack Break", icon: <Coffee size={20} /> },
  { title: "Creative Activities", icon: <Palette size={20} /> },
  { title: "Storytelling Sessions", icon: <BookOpen size={20} /> },
  { title: "Fun Playtime", icon: <Smile size={20} /> },
  { title: "Rest & Relaxation", icon: <Moon size={20} /> },
];

export function DailyRoutine() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="A Day At Our School" 
          subtitle="Every day is a beautiful mix of learning, laughter, creativity, and exploration."
        />

        <div className="max-w-3xl mx-auto mt-20 relative">
          {/* Animated central line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-yellow via-primary-pink to-primary-blue md:-translate-x-1/2 rounded-full origin-top"
          />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`flex items-center relative ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}
                >
                  {/* Timeline Dot & Icon */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-0 md:-translate-x-1/2 w-14 h-14 rounded-full bg-white border-4 border-primary-yellow flex items-center justify-center text-primary-royal shadow-lg z-10">
                    {item.icon}
                  </div>
                  
                  {/* Content Container */}
                  <div className={`w-full pl-20 md:pl-0 md:w-1/2 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <div className={`bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative ${isEven ? 'md:origin-right' : 'md:origin-left'}`}>
                      {/* Arrow */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-50 border-t border-r border-slate-100 transform ${isEven ? '-right-2 rotate-45' : '-left-2 -rotate-[135deg]'}`} />
                      
                      <h4 className="font-baloo font-bold text-xl text-slate-800">{item.title}</h4>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
