import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/Button';
import { useState } from 'react';

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onPlaying = () => setVideoReady(true);
    const onCanPlay = () => {
      // ensure we try to play once it's primed
      v.play().catch(() => {});
    };

    v.addEventListener('playing', onPlaying);
    v.addEventListener('canplay', onCanPlay);

    // attempt immediate play in case autoplay is allowed
    v.play().catch(() => {});

    return () => {
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('canplay', onCanPlay);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-blue-50 via-white to-primary-peach/30">
      {/* Prefer video sources for smooth playback; GIF remains as fallback if no video is present */}
      {/* Video background (attempt to autoplay via ref) */}
      <video
        ref={videoRef}
        id="hero-bg-video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/hero-video.gif"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-700"
        style={{ zIndex: 0, opacity: videoReady ? 1 : 0 }}
      >
        <source src="/hero-video.webm" type="video/webm" />
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Poster overlay shown while video is loading (uses GIF as poster for immediate visual) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
        style={{
          backgroundImage: "url('/hero-video.gif')",
          zIndex: 0,
          opacity: videoReady ? 0 : 1,
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 10 }}>
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] w-32 h-32 bg-primary-yellow/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            x: [0, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 right-[10%] w-64 h-64 bg-primary-pink/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-blue/10 rounded-full blur-[100px]"
        />

        {/* Floating Doodles (SVGs) */}
        <motion.svg style={{ y: y1 }} className="absolute top-32 right-[15%] w-24 h-24 text-primary-yellow opacity-80" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" />
        </motion.svg>
        <motion.svg style={{ y: y2 }} className="absolute bottom-32 left-[15%] w-20 h-20 text-primary-pink opacity-80" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="40" />
        </motion.svg>
        <motion.svg style={{ y: y1 }} className="absolute top-1/3 left-[5%] w-16 h-16 text-primary-blue opacity-60" viewBox="0 0 100 100" fill="currentColor">
          <rect x="20" y="20" width="60" height="60" rx="10" transform="rotate(45 50 50)" />
        </motion.svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative text-center" style={{ zIndex: 20 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.12, type: 'spring', stiffness: 140 }}
            className="inline-block mb-6 px-6 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-primary-yellow/30 shadow-sm text-primary-royal font-nunito font-bold text-sm tracking-wide uppercase"
            style={{ backdropFilter: 'saturate(120%) blur(6px)' }}
          >
            Welcome to Shreem Shakthi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-baloo leading-tight mb-6 text-white"
            style={{ textShadow: '0 10px 30px rgba(0,0,0,0.45)' }}
          >
            A Happy Place Where <br className="hidden md:block" />
            <span style={{ backgroundImage: 'linear-gradient(90deg,#4f46e5,#fb7185)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Learning Begins</span> with Smiles
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-white/90 font-inter max-w-3xl mx-auto mb-10 leading-relaxed"
            style={{ textShadow: '0 6px 18px rgba(0,0,0,0.35)' }}
          >
            At Shreem Shakthi Play School & Day Care, every child is encouraged to explore, imagine, learn, and grow in a safe and joyful environment filled with care and creativity.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-yellow-400 text-slate-900 shadow-lg">
              Book a School Visit
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Enroll Today
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-primary-royal opacity-60"
      >
        <span className="font-nunito font-bold text-sm mb-2">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-current rounded-full" />
        </div>
      </motion.div>

    </section>
  );
}
