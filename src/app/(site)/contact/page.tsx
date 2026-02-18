import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#6DD8C0] text-sm font-medium">Get in Touch</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Contact{" "}
            <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">
              Externix
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Ready to transform your business operations? Our team is here to help you every step of the way.
          </p>
        </div>
      </section>

      <Contact />
    </>
  );
}
