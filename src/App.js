import React from 'react';
import './App.css';
import './index.css';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import About from './sections/About';
import SignatureDishes from './sections/SignatureDishes';
import Menu from './sections/Menu';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import Reservation from './sections/Reservation';
import Location from './sections/Location';
import Footer from './sections/Footer';
<<<<<<< HEAD
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0F0F0F] text-white overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <SignatureDishes />
          <Menu />
          <Gallery />
          <Testimonials />
          <Reservation />
          <Location />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
=======

function App() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <SignatureDishes />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </div>
>>>>>>> 4ad084c4a6366a57d65c57383c6c4bdc426a86a1
  );
}

export default App;
