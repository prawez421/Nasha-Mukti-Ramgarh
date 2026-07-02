import React from 'react'
import Header from '../home/components/Header'
import Hero from './components/Hero'
import Recovery from './components/Recovery'
import Services from './components/Services'
import Facilities from './components/Facilities'
import ContactBanner from './components/ContactBanner'

const Pages = ()=> {
  return (
    <>
    {/* Header */}
  
      <Header />

  {/* Hero Section */}
      <section >
        <Hero />
      </section>
      <Recovery />
      <Services />
      <Facilities />
      <ContactBanner />
     

      </>
  )
}

export default Pages
