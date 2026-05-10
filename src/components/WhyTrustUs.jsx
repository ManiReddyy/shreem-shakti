import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Card } from './ui/Card';
import { ShieldCheck, Users, MessageCircleHeart, Smile, Target } from 'lucide-react';

const reasons = [
  {
    icon: <Users size={32} />,
    title: "Caring & Supportive Faculty",
    desc: "Our teachers create a warm, loving, and encouraging atmosphere.",
    color: "text-primary-pink",
    bg: "bg-primary-pink/10"
  },
  {
    icon: <MessageCircleHeart size={32} />,
    title: "Regular Parent Communication",
    desc: "Timely updates and communication to keep you connected to your child's progress.",
    color: "text-primary-blue",
    bg: "bg-primary-blue/10"
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Safe & Secure Environment",
    desc: "A secure and hygienic campus supported by CCTV surveillance.",
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    icon: <Smile size={32} />,
    title: "Joyful Learning Ambience",
    desc: "A cheerful atmosphere filled with activities, creativity, and music.",
    color: "text-primary-yellow",
    bg: "bg-primary-yellow/10"
  },
  {
    icon: <Target size={32} />,
    title: "Skill Development Focus",
    desc: "Programs designed to improve communication, confidence, and independent thinking.",
    color: "text-primary-royal",
    bg: "bg-primary-royal/10"
  }
];

export function WhyTrustUs() {
  return (
    <section className="py-24 bg-blue-50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="What Makes Us Special" 
          subtitle="Why Parents Trust Shreem Shakthi Play School"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 justify-center">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={index === 4 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""}
            >
              <Card className="h-full flex flex-col items-center text-center group hover:shadow-2xl transition-all duration-300">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${reason.bg} ${reason.color} group-hover:scale-110 transition-transform duration-300`}>
                  {reason.icon}
                </div>
                <h3 className="text-xl font-baloo font-bold text-slate-800 mb-3 group-hover:text-primary-royal transition-colors">{reason.title}</h3>
                <p className="text-slate-600 font-inter">{reason.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
