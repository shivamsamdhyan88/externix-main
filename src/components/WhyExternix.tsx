import {
  Clock,
  Target,
  DollarSign,
  Cpu,
  Users,
  Heart,
  Eye,
  Award,
  UserCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Clock,
    title: "24*7 Customer Support",
    description:
      "Round-the-clock customer assistance ensuring your business never misses a beat, with dedicated teams available at all times.",
  },
  {
    icon: Target,
    title: "99+% Accuracy",
    description:
      "Industry-leading accuracy rates across all our processes, backed by rigorous quality assurance and continuous monitoring.",
  },
  {
    icon: DollarSign,
    title: "Flexible, Reliable & Affordable",
    description:
      "Scalable services that adapt to your business needs, delivering enterprise-quality results at competitive pricing.",
  },
  {
    icon: Cpu,
    title: "Advanced Technology",
    description:
      "Leveraging cutting-edge tools and platforms to streamline operations and maximize efficiency in every process.",
  },
  {
    icon: Users,
    title: "Experienced & Expert Team",
    description:
      "A highly skilled workforce with deep domain expertise, continuously trained to deliver exceptional outcomes.",
  },
  {
    icon: Heart,
    title: "Long Term Customer Retention",
    description:
      "Building lasting partnerships through consistent quality, trust, and a genuine commitment to client success.",
  },
  {
    icon: Eye,
    title: "Transparency & Diversity",
    description:
      "Open communication and inclusive practices that foster trust and drive innovation across all engagements.",
  },
  {
    icon: Award,
    title: "Consistency in Quality",
    description:
      "Unwavering quality standards maintained through robust processes, audits, and continuous improvement protocols.",
  },
  {
    icon: UserCheck,
    title: "Client Centric",
    description:
      "Every decision revolves around your success, with customized solutions tailored to your specific business objectives.",
  },
];

export default function WhyExternix() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#1B8F7E] font-semibold text-sm uppercase tracking-wider mb-3">
            WHY EXTERNIX
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Easy to Adopt, Easy to Use,{" "}
            <span className="gradient-text">Easy to Manage</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => (
            <div
              key={item.title}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 card-hover hover:border-[#3DC4A8]/40"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#e6f5f2] flex items-center justify-center group-hover:bg-[#1B8F7E] transition-colors duration-300 flex-shrink-0">
                  <item.icon
                    size={22}
                    className="text-[#1B8F7E] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
