import {
  Phone,
  FileText,
  PhoneIncoming,
  Mail,
  Monitor,
  Database,
  Megaphone,
  Share2,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import Onboarding from "@/components/Onboarding";

const services = [
  {
    id: "voice",
    icon: Phone,
    title: "Voice Process",
    description:
      "Professional voice-based customer support with trained agents delivering exceptional call handling.",
    details: [
      "Inbound customer service calls",
      "Technical support via phone",
      "Multilingual voice support",
      "Quality monitoring and coaching",
      "Real-time call analytics",
    ],
    color: "from-[#0B2D42] to-[#14665E]",
    bg: "bg-[#e6f5f2]",
  },
  {
    id: "non-voice",
    icon: FileText,
    title: "Non-Voice Process",
    description:
      "Comprehensive back-office operations including data entry, document processing, and chat support.",
    details: [
      "Data entry and processing",
      "Document management",
      "Live chat support",
      "Content moderation",
      "Form processing and validation",
    ],
    color: "from-[#14665E] to-[#1B8F7E]",
    bg: "bg-[#e0f7f1]",
  },
  {
    id: "inbound-outbound",
    icon: PhoneIncoming,
    title: "Inbound & Outbound",
    description:
      "Complete call center solutions for customer inquiries, sales calls, and lead generation campaigns.",
    details: [
      "Customer inquiry handling",
      "Sales and lead generation",
      "Appointment scheduling",
      "Survey and feedback collection",
      "Campaign management",
    ],
    color: "from-[#1B8F7E] to-[#3DC4A8]",
    bg: "bg-[#dff5ee]",
  },
  {
    id: "email",
    icon: Mail,
    title: "Email Process",
    description:
      "Efficient email management and response services ensuring timely customer communication.",
    details: [
      "Email response management",
      "Ticket classification and routing",
      "Template-based responses",
      "Escalation handling",
      "SLA-compliant turnaround",
    ],
    color: "from-[#3DC4A8] to-[#6DD8C0]",
    bg: "bg-[#d5f0e8]",
  },
  {
    id: "it-helpdesk",
    icon: Monitor,
    title: "IT Help Desk",
    description:
      "Technical support services for software, hardware, and network-related customer issues.",
    details: [
      "Level 1 and Level 2 support",
      "Software troubleshooting",
      "Hardware diagnostics",
      "Network issue resolution",
      "Remote desktop assistance",
    ],
    color: "from-[#0F3D5B] to-[#1B8F7E]",
    bg: "bg-[#e2eef5]",
  },
  {
    id: "data-mining",
    icon: Database,
    title: "Data Mining",
    description:
      "Advanced data extraction, analysis, and processing to uncover valuable business insights.",
    details: [
      "Web scraping and data collection",
      "Data cleansing and validation",
      "Market research data gathering",
      "Competitive analysis",
      "Business intelligence reporting",
    ],
    color: "from-[#14665E] to-[#6DD8C0]",
    bg: "bg-[#e6f5f2]",
  },
  {
    id: "digital-marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Result-driven digital marketing strategies designed to increase brand visibility, generate quality leads, and maximize ROI across all digital channels.",
    details: [
      "Search Engine Optimization (SEO) & keyword strategy",
      "Pay-Per-Click (PPC) advertising & Google Ads management",
      "Content marketing & blog writing",
      "Email marketing campaigns & automation",
      "Performance tracking, analytics & reporting",
    ],
    color: "from-[#0B2D42] to-[#1B8F7E]",
    bg: "bg-[#e2eef5]",
  },
  {
    id: "social-media-management",
    icon: Share2,
    title: "Social Media Management",
    description:
      "End-to-end social media handling — from strategy and content creation to community management and analytics — to build a strong and engaging online presence for your brand.",
    details: [
      "Social media strategy & content calendar planning",
      "Creative content creation (graphics, reels, stories)",
      "Community management & audience engagement",
      "Paid social advertising (Meta, LinkedIn, Twitter/X)",
      "Monthly analytics, insights & performance reporting",
    ],
    color: "from-[#1B8F7E] to-[#6DD8C0]",
    bg: "bg-[#dff5ee]",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#6DD8C0] text-sm font-medium">Our Services</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">
              BPO Solutions
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We offer a complete suite of business process outsourcing services
            designed to optimize your operations and enhance customer experience.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <service.icon size={26} className="text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6 text-lg">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-[#3DC4A8] flex-shrink-0" />
                      <span className="text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className={`${service.bg} rounded-3xl p-12 flex items-center justify-center min-h-[300px]`}>
                  <service.icon size={120} className="text-[#3DC4A8]/30" strokeWidth={0.5} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Onboarding />
    </>
  );
}
