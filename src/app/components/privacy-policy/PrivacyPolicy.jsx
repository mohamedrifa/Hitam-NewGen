import React from "react";

const PrivacyPolicy = () => {
  return (
    <>
      <div className="h-20 bg-black" />
      <div className="min-h-[150px] flex flex-col items-center justify-center text-center px-4 pt-10 pb-5">
        <h2 className="border border-black px-4 py-1 rounded-full text-xs font-bold">Privacy Policy</h2>
        <h1 className="text-3xl md:text-4xl font-bold text-[#12151d] mt-4">Hitam Newgen Privacy Policy</h1>
        
        <p className="text-center text-sm max-w-3xl mx-auto">
          Hitam Newgen Evolutions Pvt. Ltd. ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information across our websites, mobile apps, platforms, and services under all 9 verticals — including but not limited to education, astrology, wellness, AI tools, and digital marketing.
        </p>
      </div>

      <div className="px-4 md:px-2 text-[#12151d] text-xs pb-10 md:text-sm leading-relaxed max-w-screen-xl mx-auto">
        <h2 className="text-base md:text-lg font-semibold mb-4">1. Information We Collect</h2>
        <ul className="list-disc list-inside space-y-1 mb-4 pl-4 text-justify">
          <li><strong>Personal Information:</strong> Name, email, phone number, address, DOB, etc.</li>
          <li><strong>Usage Data:</strong> IP address, device info, browser type, pages visited, time spent, etc.</li>
          <li><strong>Transactional Data:</strong> Payment details (processed via secure third parties), purchase history, subscriptions.</li>
          <li><strong>Content & Communication:</strong> Messages, forms, testimonials, or media you upload.</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">2. How We Use Your Information</h2>
        <ul className="list-disc list-inside space-y-1 mb-4 text-justify pl-4">
          <li>Deliver and improve our services across all verticals</li>
          <li>Communicate updates, offers, or newsletters (with your consent)</li>
          <li>Respond to queries or support requests</li>
          <li>Track usage analytics and improve user experience</li>
          <li>Maintain legal and regulatory compliance</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">3. Data Protection & Security</h2>
        <p className="mb-4">We implement appropriate security measures including encryption, access control, and secure server environments to protect your data. However, no online transmission is 100% secure, and users are advised to take standard precautions.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">4. Sharing & Disclosure</h2>
        <p className="mb-2">We do not sell or rent your personal data. We may share limited data with:</p>
        <ul className="list-disc list-inside space-y-1 mb-4 pl-4 text-justify">
          <li>Trusted third-party services (e.g., payment processors, analytics tools)</li>
          <li>Legal authorities, if required under applicable laws</li>
          <li>Business partners, only when you opt into services provided jointly</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">5. Cookies & Tracking Technologies</h2>
        <p className="mb-4">We use cookies and similar tools for website functionality, analytics, and personalization. You can modify cookie settings through your browser at any time.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">6. Your Rights & Choices</h2>
        <ul className="list-disc list-inside space-y-1 mb-4 pl-4 text-justify">
          <li>Access or update your personal data</li>
          <li>Request deletion of your account</li>
          <li>Opt out of marketing communications</li>
          <li>File a complaint regarding data use or privacy</li>
        </ul>
        <p className="mb-4">To exercise your rights, contact us at <a href="mailto:privacy@hitamnewgen.com" className="text-blue-600 underline font-semibold">privacy@hitamnewgen.com</a></p>

        <h2 className="text-base md:text-lg font-semibold mb-4">7. Data Retention</h2>
        <p className="mb-4">We retain user data only for as long as necessary for business, legal, or contractual purposes. When no longer required, data is securely deleted.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">8. Updates to This Policy</h2>
        <p className="mb-4">This policy may be updated periodically. All changes will be posted on this page with an updated effective date.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">Contact Us</h2>
        <p className="mb-2">If you have any questions about this Privacy Policy, you can reach us at:</p>
        <a href="mailto:privacy@hitamnewgen.com" className="text-blue-600 underline hover:text-blue-800">privacy@hitamnewgen.com</a><br />
        <a href="https://www.hitamnewgen.com" className="text-blue-600 underline hover:text-blue-800">www.hitamnewgen.com</a>
      </div>
    </>
  );
};

export default PrivacyPolicy;
