import React from 'react'

import Sectors from '../../components/what-we-do/Sectors.jsx';
import WhyItMatters from '../../components/what-we-do/WhyItMatter.jsx';
import HitamVision from '../../components/landing-page/HidamVision.jsx';
import NewsAndFeatures from '../../components/landing-page/NewsAndFeatures.jsx';
import StatsWithMission from '../../components/what-we-do/StatsWithMission.jsx';
import HeroSection from '../../components/heroloader/HeroSection.jsx';


const WhatWeDo = () => (
  <>
    <HeroSection/>
    <Sectors />
    <WhyItMatters />
    <StatsWithMission />
    
    <NewsAndFeatures />
   
  </>
)

export default WhatWeDo;