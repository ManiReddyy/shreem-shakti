import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

const programs = [
  {
    title: "Play Group",
    desc: "A fun and interactive learning environment where children begin their first educational journey.",
    highlights: ["Sensory learning activities", "Rhymes and music", "Basic communication", "Social interaction"],
    color: "from-primary-pink to-pink-300",
    bg: "bg-pink-50"
  },
  {
    title: "Nursery",
    desc: "Structured early learning through creative teaching methods designed to make education enjoyable.",
    highlights: ["Early reading & writing", "Playful math activities", "Creative expression", "Confidence building"],
    color: "from-primary-yellow to-yellow-300",
    bg: "bg-yellow-50"
  },
  {
    title: "Day Care",
    desc: "A loving and secure space where children receive proper care, supervision, and engaging activities.",
    highlights: ["Safe & hygienic", "Caring supervision", "Structured routine", "Activity-based engagement"],
    color: "from-primary-blue to-blue-300",
    bg: "bg-blue-50"
  }
];

export function Programs() {
  return (
    <section id="programs" className="py-24 relative bg-white">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="Our Programs" 
          subtitle="Carefully designed programs to suit every stage of your child's early development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`h-full flex flex-col group overflow-hidden border-2 border-transparent hover:border-slate-100 p-0`}>
                <div className={`h-32 bg-gradient-to-br ${program.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')] bg-repeat" />
                  
                  {/* Floating elements inside header */}
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -right-8 -top-8 w-32 h-32 bg-white/20 rounded-full blur-xl"
                  />
                  
                  <h3 className="absolute bottom-6 left-8 text-3xl font-baloo font-bold text-white z-10">{program.title}</h3>
                </div>
                
                <div className={`p-8 flex-1 flex flex-col ${program.bg}`}>
                  <p className="text-slate-600 font-inter mb-6">{program.desc}</p>
                  
                  <ul className="space-y-3 mb-8 flex-1">
                    {program.highlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-nunito font-bold text-sm">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${program.color}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant="outline" className="w-full bg-white">Explore Program</Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
