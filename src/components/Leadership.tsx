import { Linkedin, Mail } from "lucide-react";

const leaders = [
  {
    name: "Tushar Sharma",
    role: "Director",
    description:
      "A seasoned professional with extensive BPO industry experience and a background as a Data Analyst. Tushar's entrepreneurial vision and strong analytical mindset drive operational excellence at Externix.",
    initials: "TS",
    gradient: "from-[#0B2D42] to-[#14665E]",
  },
  {
    name: "Dev Ahirwar",
    role: "Director",
    description:
      "A dynamic leader and visionary entrepreneur with diverse experience across multiple industries. Dev brings innovative thinking and a results-driven approach to establish Externix as a trusted industry name.",
    initials: "DA",
    gradient: "from-[#14665E] to-[#1B8F7E]",
  },
];

export default function Leadership() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#1B8F7E] font-semibold text-sm uppercase tracking-wider mb-3">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Meet Our{" "}
            <span className="gradient-text">Visionary Leaders</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Our leadership team combines diverse experience with a shared
            commitment to excellence, innovation, and client success.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover"
            >
              {/* Avatar Section */}
              <div className={`bg-gradient-to-br ${leader.gradient} p-10 text-center relative`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 border-2 border-white rounded-full" />
                  <div className="absolute bottom-4 left-4 w-24 h-24 border-2 border-white rounded-full" />
                </div>
                <div className="relative z-10">
                  <div className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-3xl font-bold text-white mb-4">
                    {leader.initials}
                  </div>
                  <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                  <span className="inline-block mt-1 text-white/80 text-sm font-medium">
                    {leader.role}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-500 leading-relaxed text-sm mb-5">
                  {leader.description}
                </p>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-9 h-9 rounded-lg bg-[#e6f5f2] flex items-center justify-center text-[#1B8F7E] hover:bg-[#1B8F7E] hover:text-white transition-colors duration-200"
                    aria-label={`${leader.name} LinkedIn`}
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="#"
                    className="w-9 h-9 rounded-lg bg-[#e6f5f2] flex items-center justify-center text-[#1B8F7E] hover:bg-[#1B8F7E] hover:text-white transition-colors duration-200"
                    aria-label={`${leader.name} Email`}
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
