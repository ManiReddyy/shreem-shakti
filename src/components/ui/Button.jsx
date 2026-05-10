import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center font-nunito font-bold rounded-full transition-colors relative overflow-hidden";
  
  const variants = {
    primary: "bg-primary-yellow text-slate-900 hover:bg-yellow-400 shadow-[0_4px_14px_0_rgba(255,217,61,0.39)]",
    secondary: "bg-primary-pink text-white hover:bg-pink-400 shadow-[0_4px_14px_0_rgba(255,143,171,0.39)]",
    outline: "border-2 border-primary-royal text-primary-royal hover:bg-primary-royal hover:text-white",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
