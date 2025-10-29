import React from "react";
import { Helmet } from "react-helmet";
import PrivacyPolicy from "../../components/privacy-policy/PrivacyPolicy";

const PrivacyPolicyPage = () => {
    return(
        <>
        <Helmet>
            <title>Privacy Policy | Hitam Newgen Evolutions Pvt. Ltd.</title>
            <meta name="description" content="Understand how Hitam Newgen collects, uses, protects, and manages your data. Review our privacy policy covering all services, platforms, and verticals." />
        </Helmet>
        <PrivacyPolicy/>
        </>
    )
}

export default PrivacyPolicyPage;
