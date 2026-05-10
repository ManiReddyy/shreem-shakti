import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function SectionHeading({ 
  title, 
  subtitle, 
  className,
  titleClassName,
  subtitleClassName,
  align = 'center'
}) {
  const alignment = {
    center: "items-center text-center",
    left: "items-start text-left",
    right: "items-end text-right"
  };

  return (
    <div className={cn("flex flex-col mb-12", alignment[align], className)}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "text-4xl md:text-5xl font-bold text-primary-royal mb-4 tracking-tight",
          titleClassName
        )}
      >
        {title}
      </motion.h2>
      
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className={cn(
            "text-lg md:text-xl text-slate-600 max-w-2xl font-inter",
            subtitleClassName
          )}
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
        className="h-1.5 w-24 bg-gradient-to-r from-primary-yellow to-primary-pink rounded-full mt-6 origin-left"
      />
    </div>
  );
}
