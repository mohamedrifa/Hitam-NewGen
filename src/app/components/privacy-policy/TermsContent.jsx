import React from "react";

const TermsOfUse = () => {
  return (
    <>
      <div className="h-20 bg-black" />
      <div className="min-h-[150px] flex flex-col items-center justify-center text-center px-4 pt-10 pb-5">
        <h2 className="border border-black px-4 py-1 rounded-full text-xs font-bold">Terms Of Service</h2>
        <h1 className="text-3xl md:text-4xl font-bold text-[#12151d] mt-4">Hitam NewGen Terms of Service</h1>
        <p className="text-center text-sm max-w-3xl mx-auto">
          By using our website or services, you agree to comply with and be legally bound by these Terms. If you do not agree to any part of the terms, you should not access or use our services.
        </p>
      </div>

      <div className="px-4 md:px-2 text-[#12151d] pb-10 text-xs md:text-sm leading-relaxed max-w-screen-xl mx-auto">
        <h2 className="text-base md:text-lg font-semibold mb-4">1. Scope of Services</h2>
        <p className="mb-4">
          Hitam Newgen operates multiple verticals offering education, consulting, software, ecommerce, and spiritual services. These terms apply across all digital and offline services provided directly or via our partners.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">2. User Responsibilities</h2>
        <p className="mb-4">
          You agree to use our services lawfully and ethically. Misuse, unauthorized access, or disruptive behaviour may result in suspension or legal action.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">3. Intellectual Property</h2>
        <p className="mb-4">
          All content, logos, course materials, software, and designs are the intellectual property of Hitam Newgen. You may not reproduce, modify, or distribute without written consent.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">4. Privacy and Data</h2>
        <p className="mb-4">
          Your privacy is important to us. Please refer to our <a href="/privacy-policy" className="text-blue-600 underline hover:text-blue-800">Privacy Policy</a> for details on how your data is collected, stored, and protected.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">5. Limitation of Liability</h2>
        <p className="mb-4">
          We are not liable for indirect, incidental, or consequential damages arising from the use of our services. All services are provided “as is” without warranties of any kind.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">6. Modifications</h2>
        <p className="mb-4">
          We may update these Terms from time to time. Continued use of our services implies acceptance of the revised terms.
        </p>

        <h2 className="text-base md:text-lg font-semibold mb-4">7. Enrollment & Account Registration</h2>
        <ul className="list-disc list-inside pl-4 mb-4 text-justify space-y-1">
          <li>To access certain services (courses, consultations, purchases, or tools), users must register an account using accurate, complete, and current information.</li>
          <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
          <li>Misuse, impersonation, or fraudulent registration will result in immediate suspension and possible legal action.</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">8. Fees & Payments</h2>
        <ul className="list-disc list-inside pl-4 mb-4 text-justify space-y-1">
          <li>All fees for courses, consultations, products, subscriptions, or services must be paid in advance via approved payment gateways.</li>
          <li>Prices are subject to change with or without prior notice but will not affect already-enrolled or purchased services.</li>
          <li>Hitam Newgen is not responsible for third-party payment failures.</li>
          <li>Taxes and transaction charges may apply and will be notified at checkout.</li>
        </ul>

        <h2 className="text-base md:text-lg font-semibold mb-4">9. Termination of Access</h2>
        <ul className="list-disc list-inside pl-4 mb-4 text-justify space-y-1">
          <li>You violate these Terms or any applicable law</li>
          <li>You engage in harmful, unethical, or abusive behavior</li>
          <li>You attempt to hack, disrupt, or misuse our system or services</li>
        </ul>
        <p className="mb-4">In such cases, any remaining service time, credits, or subscriptions may be forfeited without refund.</p>

        <h2 className="text-base md:text-lg font-semibold mb-4">10. Contact Us</h2>
        <p>If you have any questions or concerns regarding these Terms, please contact:</p>
        <a href="mailto:legal@hitamnewgen.com" className="text-blue-600 underline hover:text-blue-800">legal@hitamnewgen.com</a>
      </div>
    </>
  );
};

export default TermsOfUse;