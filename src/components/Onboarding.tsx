import { CalendarCheck, ClipboardList, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: CalendarCheck,
    title: "Schedule a free consultation",
    description: "Book a call with our experts to discuss your business needs and explore how we can help.",
  },
  {
    num: "02",
    icon: ClipboardList,
    title: "Define your needs & goals",
    description: "We work with you to outline specific requirements, KPIs, and success metrics for your project.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Launch your team",
    description: "Your dedicated team goes live with seamless integration into your existing workflows.",
  },
];

const benefits = [
  "High quality, English-speaking agents",
  "Personalized sales and support strategy",
  "Seamless integration with your current systems and processes",
  "A dedicated team that adapts to your needs",
  "Transparent reporting and performance tracking",
];

export default function Onboarding() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#1B8F7E] font-semibold text-sm uppercase tracking-wider mb-3">
            ONBOARDING
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How to{" "}
            <span className="gradient-text">Get Started</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We offer a complete suite of business process outsourcing services
            designed to optimize your operations and enhance customer experience.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={step.num} className="relative group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-[#3DC4A8]/40 to-transparent z-0" />
              )}
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-[#e6f5f2] group-hover:bg-[#1B8F7E] transition-colors duration-300 mb-6 relative">
                  <step.icon
                    size={36}
                    className="text-[#1B8F7E] group-hover:text-white transition-colors duration-300"
                  />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-lg gradient-primary text-white text-xs font-bold flex items-center justify-center shadow-lg">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="gradient-dark rounded-3xl p-10 md:p-14 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B8F7E] rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#3DC4A8] rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
              What will you get from Externix
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-[#6DD8C0] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
