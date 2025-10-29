import React from 'react'
import OurStory from '../../components/who-we-are/OurStory'
import CompanySnapshot from '../../components/who-we-are/CompanySnapshot'
import MissionVision from '../../components/who-we-are/MissionVision'
import MilestoneLayout from '../../components/who-we-are/MilestoneLayout'
import LeaderTeam from '../../components/who-we-are/LeaderTeam'
import HeroSection from '../../components/heroloader/HeroSection'



const WhoWeAre = () => {
  return (
    <>
        <HeroSection/>
        <OurStory />
        <CompanySnapshot />
        <MissionVision/>
        <MilestoneLayout />
        <LeaderTeam />
            
    </>
  )
}

export default WhoWeAre