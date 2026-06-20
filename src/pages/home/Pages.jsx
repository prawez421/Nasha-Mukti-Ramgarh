import React from 'react'
import Navbar from '../../components/Navbar'
import Header from '../home/components/Header'
import Hero from './components/Hero'
import Recovery from './components/Recovery'
import Services from './components/Services'
import Facilities from './components/Facilities'
import ContactBanner from './components/ContactBanner'
import Footer from '../../components/Footer'
const Pages = ()=> {
  return (
    <>
    {/* Header */}
    <header>
      <Header />
      </header>
   {/* Navbar */}
      <nav className='sticky top-0 w-full shadow-2xl'>
      <Navbar />
      </nav>
  {/* Hero Section */}
      <section >
        <Hero />
      </section>
      <Recovery />
      <Services />
      <Facilities />
      <ContactBanner />
      <Footer />

      </>
  )
}

export default Pages
