import React from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Services from './components/Services'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Lightbox from './components/Lightbox'
import Popup from './components/Popup'
import { LightboxProvider } from './components/LightboxContext'

export default function App() {
  return (
    <LightboxProvider>
      <TopBar />
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Services />
      <Process />
      <Testimonials />
      <CtaBanner />
      <Contact />
      <Footer />
      <Lightbox />
      <Popup />
    </LightboxProvider>
  )
}
