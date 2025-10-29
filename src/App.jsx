import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./app/shared/ScrollToTop";
import DefaultLayout from "./app/layout/DefaultLayout";
import { Toaster } from 'react-hot-toast';
import { ScatterBoxFancy3DLoader } from "./app/components/loader/ScatterBoxLoaderComponent";
import Error404 from "./app/pages/error-page/Error404";

// Lazy-loaded pages
const Homepage = lazy(() => import("./app/pages/Homepage"));
const WhoWeAre = lazy(() => import("./app/pages/who-we-are/WhoWeAre"));
const WhatWeDo = lazy(() => import("./app/pages/what-we-do/WhatWeDo"));
const FAQPage = lazy(() => import("./app/pages/faq/FAQPage"));
const CareerPage = lazy(() => import("./app/pages/career/CareerPage"));
const ContactUsPage = lazy(() => import("./app/pages/contactus/contactus"));
const BlogOverviewPage = lazy(() => import("./app/pages/blogpage/BlogOverviewPage"));
const BlogListPage = lazy(() => import("./app/pages/blogpage/BlogListPage"));
const Vertical = lazy(() => import("./app/pages/verticles/Vertical"));
const TermsOfUsePage = lazy(() => import("./app/pages/privacy-policy/TermOfUsePage"));
const PrivacyPolicyPage = lazy(() => import("./app/pages/privacy-policy/PrivacyPolicyPage"));
const CookiesPolicyPage = lazy(() => import("./app/pages/privacy-policy/CookiesPolicyPage"));

const App = () => {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <ScrollToTop />
      <Suspense fallback={<ScatterBoxFancy3DLoader/>}>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/verticals/:key" element={<Vertical />} />
            <Route path="/blogs/:id" element={<BlogOverviewPage />} />
            <Route path="/insights" element={<BlogListPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/careers" element={<CareerPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/terms-of-use" element={<TermsOfUsePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/cookies-policy" element={<CookiesPolicyPage />} />
            <Route path="*" element={<Error404 />} />
          </Route>
          <Route path="*" element={<Error404 />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
