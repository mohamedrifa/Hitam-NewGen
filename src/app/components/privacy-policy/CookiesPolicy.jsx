import React from "react";

const CookiesPolicy = () => {
  return (
    <>
      <div className="h-20 bg-black" />
      <div className="min-h-[150px] flex flex-col items-center justify-center text-center pt-10 pb-5">
        <h2 className="border border-black px-4 py-1 rounded-full text-xs font-bold">
          Cookies Policy
        </h2>
        <h1 className="text-3xl md:text-4xl font-bold text-[#12151d] mt-4">
          Hitam Newgen Cookies Policy
        </h1>
        
        <p className="text-center text-sm max-w-3xl mx-auto">
          This Cookies Policy explains how Hitam Newgen Evolutions Pvt. Ltd. (“we,” “our,” or “us”) uses cookies and similar technologies when you visit our websites, use our platforms, or access any of our services across our 9 verticals.
        </p>
      </div>

      <div className="px-4 md:px-2 text-[#12151d] text-xs pb-10 md:text-sm leading-relaxed max-w-screen-xl mx-auto">
        <h2 className="text-base md:text-lg font-semibold mb-4">1. What Are Cookies?</h2>
        <p className="mb-4">
          Cookies are small data files placed on your device (computer, tablet, or mobile) when you visit a website. They help websites remember your preferences, improve functionality, and provide insights into site performance.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">2. How We Use Cookies</h2>
        <ul className="list-disc list-inside space-y-1 mb-4 pl-4">
          <li>Remember user preferences and login sessions</li>
          <li>Analyze traffic and user behavior on our websites</li>
          <li>Enable core functionality (e.g., forms, shopping carts, dashboard features)</li>
          <li>Deliver targeted ads through platforms like Google and Facebook</li>
          <li>Improve website performance and personalization</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">3. Types of Cookies We Use</h2>
        <ol className="list-decimal list-inside space-y-2 pl-4 mb-4">
          <li><strong>Essential Cookies</strong>: Necessary for website functionality, such as logins, page navigation, and security features.</li>
          <li><strong>Performance Cookies</strong>: Help us understand how users interact with our site (e.g., Google Analytics).</li>
          <li><strong>Functional Cookies</strong>: Store user preferences, such as language or display settings.</li>
          <li><strong>Marketing/Advertising Cookies</strong>: Used to deliver relevant ads and track ad performance across platforms.</li>
        </ol>

        <h2 className="text-base md:text-lg font-semibold mb-4">4. Third-Party Cookies</h2>
        <p className="mb-4">
          We may allow third-party service providers (such as ad platforms, analytics providers, and social media tools) to place cookies on your device when you interact with our platforms. These cookies are subject to the providers’ own privacy policies.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">5. Managing Cookies</h2>
        <p className="mb-2">You can control or disable cookies through your browser settings. However, disabling certain cookies may affect the functionality and user experience of our site.</p>
        <ul className="list-disc list-inside space-y-1 mb-4 pl-4">
          <li>Google Chrome: Settings &gt; Privacy and Security &gt; Cookies</li>
          <li>Firefox: Preferences &gt; Privacy & Security &gt; Cookies and Site Data</li>
          <li>Safari: Preferences &gt; Privacy &gt; Manage Website Data</li>
          <li>Edge: Settings &gt; Site Permissions &gt; Cookies and Site Data</li>
        </ul>
        <p className="mb-4">You may also opt out of personalized advertising through tools such as YourAdChoices.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">6. Updates to This Policy</h2>
        <p className="mb-4">
          We may update this Cookies Policy as needed to reflect changes in regulations, technology, or services. Please check this page periodically for updates.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">7. Cookie Retention Duration</h2>
        <p className="mb-4">
          Cookies may be stored on your device for session-based use (which expire once you close your browser) or as persistent cookies, which remain until deleted or expired. We ensure cookie duration is appropriate to its purpose and does not store data longer than necessary.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">8. User Consent</h2>
        <p className="mb-4">
          When you visit our website for the first time, you will see a cookie consent banner. By clicking “Accept” or continuing to browse, you provide consent for us to use cookies in accordance with this policy. You may withdraw your consent at any time by adjusting your browser settings or clearing cookies manually.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">9. Contact Us</h2>
        <p className="mb-2">For questions or concerns about our Cookies Policy, reach us at:</p>
        <a href="mailto:privacy@hitamnewgen.com" className="text-blue-600 underline hover:text-blue-800">privacy@hitamnewgen.com</a><br />
        <a href="https://www.hitamnewgen.com" className="text-blue-600 underline hover:text-blue-800">www.hitamnewgen.com</a>
      </div>
    </>
  );
};

export default CookiesPolicy;
