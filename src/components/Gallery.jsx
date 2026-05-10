import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';

const galleryItems = [
  { src: '/gallery-1.jpg', title: 'Classroom learning', span: 'col-span-1 row-span-1' },
  { src: '/gallery-2.jpg', title: 'Fun activities', span: 'col-span-1 row-span-1 md:col-span-2 md:row-span-2' },
  { src: '/gallery-3.jpg', title: 'Creative sessions', span: 'col-span-1 row-span-2' },
  { src: '/gallery-4.jpg', title: 'Celebrations', span: 'col-span-1 row-span-1' },
  { src: '/gallery-5.jpg', title: 'Happy moments', span: 'col-span-1 row-span-1 md:col-span-2' },
  { src: '/gallery-6.jpg', title: 'Play time', span: 'col-span-1 row-span-1' },
  { src: '/gallery-7.jpg', title: 'Little smiles', span: 'col-span-2 row-span-1' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          title="Gallery" 
          subtitle="Moments Filled with Smiles & Learning"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-6xl mx-auto auto-rows-[150px] md:auto-rows-[200px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${item.span} group relative rounded-[2rem] overflow-hidden cursor-pointer`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h4 className="font-baloo font-bold text-white text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <p className="text-slate-500 font-inter text-sm max-w-xl mx-auto">
            A glimpse into classroom learning, activities, celebrations, and joyful moments.
           </p>
        </div>
      </div>
    </section>
  );
}
