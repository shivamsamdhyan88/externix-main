export default function PrivacyPage() {
  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Privacy Policy</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Your privacy is important to us. This policy outlines how we collect, use, and protect your data.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto prose prose-lg prose-gray">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
              <p className="text-gray-500 leading-relaxed">
                We collect information you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us via email or phone. This may include your name, email address, phone number, company name, and any other information you choose to provide.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-500 leading-relaxed">
                We use the information we collect to respond to your inquiries, provide our services, improve our operations, communicate with you about services and updates, and comply with legal obligations.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-500 leading-relaxed">
                We implement enterprise-grade security measures to protect your personal information. We use encryption, access controls, and regular security audits to safeguard your data from unauthorized access, alteration, or disclosure.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-500 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:support@externix.com" className="text-blue-600 hover:underline">
                  support@externix.com
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
