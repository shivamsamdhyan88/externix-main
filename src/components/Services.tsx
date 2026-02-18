import Link from "next/link";
import {
  Phone,
  FileText,
  PhoneIncoming,
  Mail,
  Monitor,
  Database,
  Megaphone,
  Share2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Phone,
    title: "Voice Process",
    description:
      "Professional voice-based customer support with trained agents delivering exceptional call handling.",
    color: "from-[#0B2D42] to-[#14665E]",
    shadow: "shadow-[#0B2D42]/20",
    bg: "bg-[#e6f5f2]",
  },
  {
    icon: FileText,
    title: "Non-Voice Process",
    description:
      "Comprehensive back-office operations including data entry, document processing, and chat support.",
    color: "from-[#14665E] to-[#1B8F7E]",
    shadow: "shadow-[#14665E]/20",
    bg: "bg-[#e0f7f1]",
  },
  {
    icon: PhoneIncoming,
    title: "Inbound & Outbound",
    description:
      "Complete call center solutions for customer inquiries, sales calls, and lead generation campaigns.",
    color: "from-[#1B8F7E] to-[#3DC4A8]",
    shadow: "shadow-[#1B8F7E]/20",
    bg: "bg-[#dff5ee]",
  },
  {
    icon: Mail,
    title: "Email Process",
    description:
      "Efficient email management and response services ensuring timely customer communication.",
    color: "from-[#3DC4A8] to-[#6DD8C0]",
    shadow: "shadow-[#3DC4A8]/20",
    bg: "bg-[#d5f0e8]",
  },
  {
    icon: Monitor,
    title: "IT Help Desk",
    description:
      "Technical support services for software, hardware, and network-related customer issues.",
    color: "from-[#0F3D5B] to-[#1B8F7E]",
    shadow: "shadow-[#0F3D5B]/20",
    bg: "bg-[#e2eef5]",
  },
  {
    icon: Database,
    title: "Data Mining",
    description:
      "Advanced data extraction, analysis, and processing to uncover valuable business insights.",
    color: "from-[#14665E] to-[#6DD8C0]",
    shadow: "shadow-[#14665E]/20",
    bg: "bg-[#e6f5f2]",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Result-driven digital marketing strategies including SEO, PPC, content marketing, and performance campaigns to grow your brand online.",
    color: "from-[#0B2D42] to-[#1B8F7E]",
    shadow: "shadow-[#0B2D42]/20",
    bg: "bg-[#e2eef5]",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description:
      "End-to-end social media handling — content creation, scheduling, community management, and analytics to boost your online presence.",
    color: "from-[#1B8F7E] to-[#6DD8C0]",
    shadow: "shadow-[#1B8F7E]/20",
    bg: "bg-[#dff5ee]",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#1B8F7E] font-semibold text-sm uppercase tracking-wider mb-3">
            SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive{" "}
            <span className="gradient-text">BPO Solutions</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We offer a complete suite of business process outsourcing services
            designed to optimize your operations and enhance customer experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-white rounded-2xl p-8 border border-gray-100 card-hover hover:border-transparent relative overflow-hidden"
            >
              {/* Hover gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div
                  className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors duration-300`}
                >
                  <service.icon
                    size={26}
                    className={`text-[#0B2D42] group-hover:text-white transition-colors duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-6 group-hover:text-white/80 transition-colors duration-300">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-[#1B8F7E] font-semibold text-sm group-hover:text-white transition-colors duration-300"
                >
                  More Details
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
