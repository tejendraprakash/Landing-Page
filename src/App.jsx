import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <main>
        <Hero />
        <section id="features" className="py-20 px-6 lg:px-24">
          <Features />
        </section>
        <section id="about" className="py-20 px-6 lg:px-24">
          <About />
        </section>
        <section id="cta" className="py-20 px-6 lg:px-24">
          <CTA />
        </section>
      </main>
      <Footer />
    </div>
  )
}
