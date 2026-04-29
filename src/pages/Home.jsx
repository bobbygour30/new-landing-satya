import React from 'react'
import Navbar from '../components/Navbar'
import SatyaLandingSection from '../components/SatyaLandingSection'
import SatyaStatsBanner from '../components/SatyaStatsBanner'
import VideosSection from '../components/VideosSection'
import IndustrySecretsGrid from '../components/IndustrySecretsGrid'
import SatyaSevenPrinciples from '../components/SatyaSevenPrinciples'
import SatyaComparisonTable from '../components/SatyaComparisonTable'
import SatyaFoundersSection from '../components/SatyaFoundersSection'
import SatyaTestimonials from '../components/SatyaTestimonials'
import SatyaTransformationBanner from '../components/SatyaTransformationBanner'
import SatyaCaseStudies from '../components/SatyaCaseStudies'
import SatyaProTip from '../components/SatyaProTip'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <SatyaLandingSection />
      <SatyaStatsBanner />
      <VideosSection />
      <IndustrySecretsGrid />
      <SatyaSevenPrinciples />
      <SatyaComparisonTable />
      <SatyaFoundersSection />
      <SatyaTestimonials />
      <SatyaTransformationBanner />
      <SatyaCaseStudies />
      <SatyaProTip />
      <HeroSection />
      <Footer />
    </div>
  )
}

export default Home
