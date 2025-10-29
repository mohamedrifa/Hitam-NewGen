import React from 'react'
import HitamVision from '../components/landing-page/HidamVision'
import CoreValues from '../components/landing-page/CoreValues'
import NewsAndFeatures from '../components/landing-page/NewsAndFeatures'
import ContactForm from '../components/landing-page/ContactForm'
import StoryOfHitam from '../components/landing-page/StoryOfHitam'
import HeroSection from '../components/heroloader/HeroSection'
import FAQContainer from '../components/faq/FAQContainer'
import { Helmet } from 'react-helmet'


const Homepage = () => {
  return (
    <>
     
      <HeroSection/>
      <HitamVision />
      <CoreValues />
      <StoryOfHitam/>
      <ContactForm />
      <NewsAndFeatures />
      <FAQContainer/> 
    </>
  )
}

export default Homepage;