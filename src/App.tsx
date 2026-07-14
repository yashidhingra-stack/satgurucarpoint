/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Inventory from './components/Inventory';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import FAQAndTestimonials from './components/FAQAndTestimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 font-sans flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="py-6 space-y-4">
          <Inventory />
          <About />
          <Services />
          <WhyChooseUs />
          <Process />
          <FAQAndTestimonials />
        </div>
      </main>
      <Footer />
    </div>
  );
}
