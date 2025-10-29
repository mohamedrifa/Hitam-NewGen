import React from "react";
import { useParams } from "react-router-dom";
import verticalData from "../../utils/VerticalData.json";
import VidyaInfo from "../../components/verticals/VidyaInfo";
import TestimonialBlock from "../../components/verticals/TestimonialBlock";
import ReadyToEquip from "../../components/verticals/ReadyToEquip";
import NewsAndFeatures from "../../components/landing-page/NewsAndFeatures";
import HeroSection from "../../components/heroloader/HeroSection";

const Vertical = () => {
  const { key } = useParams();
  const data = verticalData[key];

  if (!data) {
    return <div className="text-red-500 p-10">No data found for "{key}"</div>;
  }

  return (
    <>
      <HeroSection/>
      <VidyaInfo data={data} />
      <TestimonialBlock />
      <ReadyToEquip data={data} />
      <NewsAndFeatures />
      
    </>
  );
};

export default Vertical;


































// import React from 'react'

// import VidyaInfo from '../../components/verticals/VidyaInfo'
// import TestimonialBlock from '../../components/verticals/TestimonialBlock'
// import ReadyToEquip from '../../components/verticals/ReadyToEquip'
// import NewsAndFeatures from '../../components/landing-page/NewsAndFeatures'
// import ContactForm from '../../components/landing-page/ContactForm'
// import HeroLoader from '../../components/landing-page/HeroSection'

// const Vertical = () => {
//   return (
//   <>
//     <HeroLoader />
//     <VidyaInfo />
//     <TestimonialBlock />
//     <ReadyToEquip />
//     <NewsAndFeatures/>
//     <ContactForm/>  
//    </>
//   )
// }

// export default Vertical