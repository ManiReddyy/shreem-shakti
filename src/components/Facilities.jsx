import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Camera, Shield, PenTool, Layout } from 'lucide-react';

const facilities = [
  {
    title: "Child-Friendly Spaces",
    icon: <Layout size={24} />,
    color: "from-primary-pink to-pink-300"
  },
  {
    title: "CCTV Surveillance",
    icon: <Camera size={24} />,
    color: "from-primary-blue to-blue-300"
  },
  {
    title: "Creative Materials",
    icon: <PenTool size={24} />,
    color: "from-primary-yellow to-yellow-300"
  },
  {
    title: "Safe Play Areas",
    icon: <Shield size={24} />,
    color: "from-primary-royal to-indigo-400"
  }
];

export function Facilities() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="School Facilities" 
          subtitle="Our campus is thoughtfully designed to create a comfortable and engaging environment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative h-64 rounded-3xl overflow-hidden group">
                {/* Fallback image background since we don't have real images */}
                <div className={`absolute inset-0 bg-gradient-to-br ${facility.color} opacity-80 group-hover:scale-105 transition-transform duration-500`} />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                
                {/* Floating decor */}
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/20 rounded-full blur-xl" />
                <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/20 rounded-full blur-xl" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-800 mb-4 shadow-sm">
                      {facility.icon}
                    </div>
                    <h3 className="text-2xl font-baloo font-bold text-white mb-2">{facility.title}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
