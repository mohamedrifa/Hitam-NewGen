import React from "react";
import WhyWorkWithUs from "../../components/careers/WhyWorkWithUs";

import JobListings from "../../components/careers/JobListings";
import InternshipSection from "../../components/careers/InternshipSection";
import HeroSection from "../../components/heroloader/HeroSection";


const CareerPage = () => {
    return(
        <>
            <HeroSection/>
            <WhyWorkWithUs/>
            <JobListings/>
            <InternshipSection/>
        </>
    )
}

export default CareerPage;
