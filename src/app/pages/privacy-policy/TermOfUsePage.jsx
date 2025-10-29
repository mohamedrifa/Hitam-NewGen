import React from "react";
import { Helmet } from "react-helmet";
import TermsOfUse from "../../components/privacy-policy/TermsContent";


const TermsOfUsePage = () =>{
    return(
        <>
        <Helmet>
            <title>Terms of Service | Hitam Newgen Evolutions Pvt. Ltd</title>
            <meta name="description" content="Review the official terms of service for Hitam Newgen. Understand your rights, responsibilities, and usage guidelines across our platforms and services." />
        </Helmet>
        <TermsOfUse/>
        </>
    )
}

export default TermsOfUsePage;
