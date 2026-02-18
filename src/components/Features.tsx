import { Headphones, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Trained professionals delivering exceptional customer service",
    color: "from-[#14665E] to-[#1B8F7E]",
    shadow: "shadow-[#1B8F7E]/25",
  },
  {
    icon: Shield,
    title: "Data Security",
    description: "Enterprise-grade protection for your sensitive information",
    color: "from-[#0B2D42] to-[#0F3D5B]",
    shadow: "shadow-[#0B2D42]/25",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Efficient processes that accelerate your business growth",
    color: "from-[#3DC4A8] to-[#6DD8C0]",
    shadow: "shadow-[#3DC4A8]/25",
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm card-hover"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg ${feature.shadow} group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
