import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';
import { Palette, Heart, Users, Sparkles, Smile, Speech } from 'lucide-react';

const philosophies = [
  {
    icon: <Palette size={32} className="text-primary-pink" />,
    title: "Creative Learning",
    desc: "Encouraging imagination and creative expression in everything we do.",
    color: "bg-primary-pink/10"
  },
  {
    icon: <Smile size={32} className="text-primary-yellow" />,
    title: "Play-Based Education",
    desc: "Making learning fun and natural through structured playtime.",
    color: "bg-primary-yellow/10"
  },
  {
    icon: <Heart size={32} className="text-primary-royal" />,
    title: "Emotional Development",
    desc: "Nurturing empathy, kindness, and emotional resilience.",
    color: "bg-primary-royal/10"
  },
  {
    icon: <Speech size={32} className="text-primary-blue" />,
    title: "Communication Skills",
    desc: "Building strong verbal and non-verbal expression abilities.",
    color: "bg-primary-blue/10"
  },
  {
    icon: <Users size={32} className="text-purple-500" />,
    title: "Social Interaction",
    desc: "Fostering teamwork, sharing, and positive relationships.",
    color: "bg-purple-500/10"
  },
  {
    icon: <Sparkles size={32} className="text-orange-500" />,
    title: "Confidence Building",
    desc: "Empowering children to believe in themselves and their abilities.",
    color: "bg-orange-500/10"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Philosophy() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="Our Philosophy" 
          subtitle="Learning Through Joyful Experiences. We believe children learn best when they are happy, curious, and actively involved."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
        >
          {philosophies.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full flex flex-col items-center text-center group hover:border-primary-yellow/30 transition-colors">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-baloo font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-600 font-inter leading-relaxed">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 max-w-4xl mx-auto text-center bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100"
        >
          <p className="text-xl md:text-2xl font-nunito font-bold text-slate-700 leading-relaxed italic">
            "Instead of pressure-based learning, we create experiences that make children excited to discover and explore the world around them."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
