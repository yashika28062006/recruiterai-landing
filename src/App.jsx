import React, { useEffect } from 'react';
import AOS from 'aos';
import Hero from './components/Hero/Hero';
import Flowcharts from './components/Flowcharts';
import Impact from './components/Impact';
import PlatformsSlider from './components/PlatformsSlider';
import Testimonials from './components/Testimonial/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Header from './components/Header';

function App() {
  useEffect(() => { AOS.init({ duration: 1000, once: true }); }, []);

  return (
    <div>
      <Header />
      <Hero />
      <Flowcharts />
      <Impact />
      <PlatformsSlider />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
}

export default App;
