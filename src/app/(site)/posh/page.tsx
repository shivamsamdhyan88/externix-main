export default function PoshPage() {
  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">POSH Policy</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Prevention of Sexual Harassment at the Workplace
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto prose prose-lg prose-gray">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment</h2>
              <p className="text-gray-500 leading-relaxed">
                Externix Informatics is committed to providing a safe and respectful work environment for all employees. We have zero tolerance for any form of sexual harassment and have established a comprehensive POSH policy in compliance with the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Scope</h2>
              <p className="text-gray-500 leading-relaxed">
                This policy applies to all employees, contractors, interns, and visitors at all Externix Informatics locations and during any work-related events or travel.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Internal Complaints Committee</h2>
              <p className="text-gray-500 leading-relaxed">
                We have established an Internal Complaints Committee (ICC) as per the Act. The ICC is responsible for receiving and addressing complaints in a confidential, fair, and timely manner. All complaints are handled with the utmost sensitivity and discretion.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Reporting</h2>
              <p className="text-gray-500 leading-relaxed">
                Employees can report incidents to the ICC through email or in person. All reports are kept strictly confidential. For questions about this policy, contact us at{" "}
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
