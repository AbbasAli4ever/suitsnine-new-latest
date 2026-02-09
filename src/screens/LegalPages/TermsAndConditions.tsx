"use client";

export const TermsAndConditions = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 mt-20 lg:mt-30 lg:px-8 py-16 bg-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-headings mb-8">
          Terms & Conditions
        </h1>

        <div className="space-y-8 text-body-text">
          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              1. Our Services
            </h2>
            <p className="text-base leading-relaxed">
              We help businesses recover frozen or held funds from payment processors like PayPal, Stripe, Shopify, Amazon, and more.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              2. User Responsibilities
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Provide accurate information and necessary documents.</li>
              <li>Authorize us to act on your behalf where required.</li>
              <li>Comply with payment processor rules.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              3. Fees & Payment
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Fees are disclosed before engagement.</li>
              <li>"No recovery, no payment" may apply where agreed.</li>
              <li>Users cover any taxes or bank fees.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              4. Disclaimer & Liability
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>We aim for fast, guaranteed recovery but cannot promise 100% success.</li>
              <li>We are not liable for delays, platform restrictions, or lost funds outside our control.</li>
              <li>Our maximum liability is limited to fees paid for the service.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              5. Privacy & Confidentiality
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Your info is used only for recovery services.</li>
              <li>We do not share your data unless required by law or to deliver our services.</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              6. Intellectual Property
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>All content on this site belongs to Suitsnine.</li>
              <li>No copying or redistribution without permission.</li>
            </ul>
          </div>

          {/* Section 7 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              7. Termination
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>We can suspend access if you violate these terms or provide false info.</li>
              <li>Users can stop services anytime, but completed work is still payable.</li>
            </ul>
          </div>

          {/* Section 8 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              8. Governing Law
            </h2>
            <p className="text-base leading-relaxed">
              These terms are governed by the laws of Pakistan.
            </p>
            <p className="text-base leading-relaxed">
              Any disputes fall under the jurisdiction of the courts in Islamabad, Pakistan.
            </p>
          </div>

          {/* Section 9 */}
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-headings">
              9. Updates
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Terms can be updated anytime.</li>
              <li>Continued use = acceptance of new terms.</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-semibold text-headings">
              Contact
            </h2>
            <p className="text-base leading-relaxed">
              Website:{" "}
              <a
                href="https://www.suitsnine.com"
                className="text-blue-600 hover:text-blue-800 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.suitsnine.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
