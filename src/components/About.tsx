import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Established in 2025 with a mission to lead",
  "Empowering youth through meaningful employment",
  "Committed to shared success and growth",
  "Industry-leading quality standards",
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#14665E] to-[#3DC4A8] rounded-3xl p-1">
              <div className="bg-white rounded-3xl p-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/logo-dark.png"
                      alt="Externix Informatics"
                      width={220}
                      height={60}
                      className="h-14 w-auto"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#e6f5f2] rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-[#14665E]">7+</div>
                      <div className="text-xs text-gray-500 mt-1">Industries Served</div>
                    </div>
                    <div className="bg-[#e0f7f1] rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-[#1B8F7E]">99%+</div>
                      <div className="text-xs text-gray-500 mt-1">Accuracy Rate</div>
                    </div>
                    <div className="bg-[#dff5ee] rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-[#3DC4A8]">24/7</div>
                      <div className="text-xs text-gray-500 mt-1">Customer Support</div>
                    </div>
                    <div className="bg-[#e8f0ed] rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-[#0B2D42]">100%</div>
                      <div className="text-xs text-gray-500 mt-1">Data Security</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative */}
            <div className="absolute -z-10 top-8 -left-8 w-full h-full bg-[#d5efe9] rounded-3xl" />
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block text-[#1B8F7E] font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Your Trusted Partner in{" "}
              <span className="gradient-text">Business Growth</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8 text-lg">
              Established in 2025, Externix Informatics is driven by the vision to
              become an industry leader while empowering youth through meaningful
              employment. We believe in shared success – when our partners grow, we
              grow together.
            </p>
            <div className="space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[#3DC4A8] flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
