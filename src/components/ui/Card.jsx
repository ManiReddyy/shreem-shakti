import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Card({ 
  children, 
  className,
  hover = true,
  glass = false,
  ...props 
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "rounded-3xl p-8 overflow-hidden relative",
        glass 
          ? "bg-white/70 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]" 
          : "bg-white shadow-xl shadow-slate-200/50 border border-slate-100",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
