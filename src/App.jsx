import React from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experiencess from './sections/Experiencess'

function App() {
  return (
    <div className="container mx-auto max-w-7xl">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <Hero />
      
      {/* about section */}
      <About />
      {/* projects section */}
      <Projects />
      {/* experince section */}
      <Experiencess />
      {/* testinomials section */}
      {/* contact section */}
      {/* footer */}
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
      <section className="min-h-screen"></section>
    </div>
  )
}

export default App
