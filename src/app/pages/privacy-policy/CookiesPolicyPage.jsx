import React from "react";
import { Helmet } from "react-helmet";
import CookiesPolicy from "../../components/privacy-policy/CookiesPolicy";


const CookiesPolicyPage = () => {
    return(
        <>
        <Helmet>
            <title>Cookies Policy | Hitam Newgen Evolutions Pvt. Ltd.</title>
            <meta name="description" content="Understand how Hitam Newgen uses cookies to enhance your experience. Review our cookie usage, types, and how to manage your preferences." />
        </Helmet>
        <CookiesPolicy/>
        </>
        
    )
}

export default CookiesPolicyPage;