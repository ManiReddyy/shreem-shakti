import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Palette, Music, BookOpen, Calculator, Puzzle, Home } from 'lucide-react';

const activities = [
  { name: "Rainbow Writing", icon: <Palette />, color: "bg-red-400" },
  { name: "Playful Math", icon: <Calculator />, color: "bg-blue-400" },
  { name: "Art & Craft", icon: <Palette />, color: "bg-green-400" },
  { name: "Painting & Drawing", icon: <Palette />, color: "bg-purple-400" },
  { name: "Rhymes & Music", icon: <Music />, color: "bg-yellow-400" },
  { name: "Storytelling", icon: <BookOpen />, color: "bg-pink-400" },
  { name: "Group Activities", icon: <Puzzle />, color: "bg-orange-400" },
  { name: "Indoor Play", icon: <Home />, color: "bg-teal-400" }
];

export function Activities() {
  return (
    <section id="activities" className="py-24 relative overflow-hidden bg-white">
      {/* Playful background doodles */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="Activities & Learning" 
          subtitle="Every day is filled with exciting experiences designed to make childhood joyful and meaningful."
        />

        <div className="mt-16 max-w-5xl mx-auto">
          {/* Zig-Zag Layout */}
          <div className="flex flex-wrap justify-center gap-6">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, rotate: Math.random() * 20 - 10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: index * 0.1 }}
                className="group relative cursor-pointer"
              >
                <div className={`w-40 h-40 md:w-48 md:h-48 rounded-[2rem] ${activity.color} flex flex-col items-center justify-center text-white shadow-lg shadow-${activity.color}/30 transform transition-transform`}>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm group-hover:scale-110 transition-transform">
                    {React.cloneElement(activity.icon, { size: 32 })}
                  </div>
                  <span className="font-baloo font-bold text-lg text-center px-4 leading-tight">{activity.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-xl text-slate-600 font-inter bg-slate-50 inline-block px-8 py-4 rounded-full border border-slate-100 shadow-sm">
              These activities help children improve creativity, coordination, communication, imagination, and social skills.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
