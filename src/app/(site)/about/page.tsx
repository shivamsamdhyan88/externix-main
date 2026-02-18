import About from "@/components/About";
import WhyExternix from "@/components/WhyExternix";
import Leadership from "@/components/Leadership";
import { Target, Eye, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#6DD8C0] text-sm font-medium">About Externix</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">Externix Informatics</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Established in 2025, we are on a mission to become the most trusted name in business process outsourcing.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#e6f5f2] to-[#dff5ee] rounded-2xl p-8 border border-[#c5e8df]">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-5">
                <Target size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed">
                To deliver world-class BPO solutions that help businesses thrive, while creating meaningful employment opportunities for talented professionals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#e2eef5] to-[#dbe7f0] rounded-2xl p-8 border border-[#c5d8e8]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B2D42] to-[#0F3D5B] flex items-center justify-center mb-5">
                <Eye size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed">
                To become the industry leader in BPO services by combining innovation, technology, and human expertise to drive exceptional results for our partners.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#dff5ee] to-[#d5f0e8] rounded-2xl p-8 border border-[#b8e2d4]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3DC4A8] to-[#6DD8C0] flex items-center justify-center mb-5">
                <Heart size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
              <p className="text-gray-500 leading-relaxed">
                Integrity, excellence, and shared success form the foundation of everything we do. We grow when our partners grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <About />
      <WhyExternix />
      <Leadership />
    </>
  );
}
