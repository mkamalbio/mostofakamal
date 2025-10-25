import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Header from './components/Header'
import Contact from './components/Contact'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <About />
      <Services />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home