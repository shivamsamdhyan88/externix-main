import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Heart,
  TrendingUp,
  GraduationCap,
  Coffee,
  ArrowRight,
} from "lucide-react";
import { jobs } from "@/data/jobs";

const perks = [
  { icon: TrendingUp, title: "Career Growth", description: "Clear paths for advancement and skill development" },
  { icon: GraduationCap, title: "Training Programs", description: "Continuous learning and professional development" },
  { icon: Heart, title: "Health Benefits", description: "Comprehensive health and wellness programs" },
  { icon: Coffee, title: "Work Culture", description: "Positive, inclusive, and collaborative environment" },
  { icon: Users, title: "Team Events", description: "Regular team outings and engagement activities" },
  { icon: Briefcase, title: "Competitive Pay", description: "Industry-standard compensation and incentives" },
];

export default function CareerPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#6DD8C0] text-sm font-medium">Join Our Team</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Build Your{" "}
            <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">
              Career With Us
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Join a team that values growth, innovation, and meaningful
            employment. We are empowering youth through exciting opportunities in the BPO industry.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Work at <span className="gradient-text">Externix</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We believe in creating an environment where talent thrives and careers flourish.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="group bg-white rounded-2xl p-6 border border-gray-100 card-hover hover:border-[#3DC4A8]/40"
              >
                <div className="w-12 h-12 rounded-xl bg-[#e6f5f2] flex items-center justify-center mb-4 group-hover:bg-[#1B8F7E] transition-colors duration-300">
                  <perk.icon
                    size={22}
                    className="text-[#1B8F7E] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{perk.title}</h3>
                <p className="text-gray-500 text-sm">{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Open <span className="gradient-text">Positions</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Explore current openings and find the right role for you.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.slug}
                className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-hover"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} /> {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {job.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/career/${job.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-all whitespace-nowrap"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/career/${job.slug}/apply`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg gradient-primary text-white text-sm font-semibold hover:scale-105 transition-transform whitespace-nowrap"
                  >
                    Apply Now
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-500 mb-4">
              Don&apos;t see a role that fits? We&apos;re always looking for talent.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#1B8F7E] font-semibold hover:text-[#14665E]"
            >
              Send us your resume
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
