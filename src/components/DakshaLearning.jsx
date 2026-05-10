import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Lightbulb, Rocket, Brain, Search, Sparkles } from 'lucide-react';

const skills = [
  { icon: <Lightbulb size={24} />, text: "Think creatively" },
  { icon: <Speech size={24} />, text: "Express confidently" },
  { icon: <Brain size={24} />, text: "Learn independently" },
  { icon: <Search size={24} />, text: "Explore with curiosity" },
  { icon: <Sparkles size={24} />, text: "Develop social skills naturally" }
];

// Reusing Speech from lucide-react just directly here for simplicity
import { Speech } from 'lucide-react';

export function DakshaLearning() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Animated Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-royal rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-pink rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-primary-yellow font-nunito font-bold text-sm uppercase tracking-wider mb-6">
                <Lightbulb size={16} />
                Our Special Approach
              </div>
              
              <h2 className="text-4xl md:text-6xl font-bold font-baloo mb-6 leading-tight">
                Concept: <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-yellow to-primary-pink">DAKSHA</span>
              </h2>
              
              <p className="text-lg text-slate-300 font-inter leading-relaxed mb-8">
                At Shreem Shakthi Play School, we follow the “Daksha” learning approach which focuses on overall skill development and joyful learning experiences. This helps children build confidence while enjoying every step of their learning journey.
              </p>

              <div className="space-y-4">
                <p className="font-nunito font-bold text-xl text-white mb-4">We encourage children to:</p>
                {skills.map((skill, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-blue to-primary-royal flex items-center justify-center text-white shrink-0">
                      {skill.icon}
                    </div>
                    <span className="font-inter text-slate-200">{skill.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative w-full max-w-lg mx-auto aspect-square"
            >
              {/* Central Circle */}
              <div className="absolute inset-0 rounded-full border-2 border-white/10 flex items-center justify-center">
                <div className="w-3/4 h-3/4 rounded-full border-2 border-white/20 flex items-center justify-center">
                  <div className="w-1/2 h-1/2 rounded-full bg-gradient-to-br from-primary-yellow to-primary-pink flex items-center justify-center shadow-[0_0_50px_rgba(255,217,61,0.5)]">
                    <Rocket size={48} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Orbiting Elements */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-primary-yellow">
                  <Lightbulb size={24} />
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-primary-blue">
                  <Brain size={24} />
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[12.5%]"
              >
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-primary-pink">
                  <Sparkles size={20} />
                </div>
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-orange-400">
                  <Speech size={20} />
                </div>
              </motion.div>
              
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
