import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Philosophy } from './components/Philosophy';
import { Programs } from './components/Programs';
import { DakshaLearning } from './components/DakshaLearning';
import { WhyTrustUs } from './components/WhyTrustUs';
import { Activities } from './components/Activities';
import { Facilities } from './components/Facilities';
import { DailyRoutine } from './components/DailyRoutine';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Admissions } from './components/Admissions';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-inter selection:bg-primary-yellow selection:text-slate-900">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Programs />
        <DakshaLearning />
        <WhyTrustUs />
        <Activities />
        <Facilities />
        <DailyRoutine />
        <Testimonials />
        <Gallery />
        <Admissions />
        <Contact />
        {/* We will add more sections here */}
      </main>

      <Footer />
    </div>
  );
}

export default App;
