import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Platform from './components/Platform';
import Features from './components/Features';
import Programs from './components/Programs';
import Impact from './components/Impact';
import Testimonials from './components/Testimonials';
import Connect from './components/Connect';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Platform />
        <Features />
        <Programs />
        <Impact />
        <Testimonials />
        <Connect />
      </main>
      <Footer />
    </>
  );
}

export default App;
