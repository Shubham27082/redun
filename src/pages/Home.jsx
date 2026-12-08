import { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Journey from '../components/sections/Journey';
import Capabilities from '../components/sections/Capabilities';
import Products from '../components/sections/Products';
import Team from '../components/sections/Team';
import Sourcing from '../components/sections/Sourcing';
import FAQ from '../components/sections/FAQ';
import Contact from '../components/sections/Contact';

const Home = () => {
  useEffect(() => {
    // Preload critical images
    const criticalImages = [
      '/images/Logo.png',
      '/images/hero-pharma-manufacturing.jpg',
      '/images/home2.jpg'
    ];

    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Journey />
      <Capabilities />
      <Products />
      <Team />
      <Sourcing />
      <FAQ />
      <Contact />
    </main>
  );
};

export default Home;
