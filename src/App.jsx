import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="font-sans antialiased text-charcoal bg-off-white">
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-serif text-2xl text-charcoal tracking-wide cursor-pointer hover:text-dusty-rose transition-colors">
            Acupuncture <span className="text-dusty-rose">&</span> Balance
          </h1>
          <ul className="hidden md:flex space-x-8 text-sm font-light tracking-widest uppercase text-gray-500">
            <li><a href="#" className="hover:text-dusty-rose transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-dusty-rose transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-dusty-rose transition-colors">Philosophy</a></li>
            <li><a href="#" className="hover:text-dusty-rose transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>
      <Hero />
      <Services />
      <About />
      <Contact />
    </div>
  );
}

export default App;
