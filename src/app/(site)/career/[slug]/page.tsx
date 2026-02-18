"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Briefcase,
  DollarSign,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { getJobBySlug } from "@/data/jobs";

export default function JobDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const job = getJobBySlug(slug);

  if (!job) {
    return (
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Job Not Found</h1>
          <p className="text-gray-300 mb-8">
            The position you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/career"
            className="inline-flex items-center gap-2 gradient-primary text-white px-6 py-3 rounded-xl font-semibold"
          >
            <ArrowLeft size={16} /> Back to Careers
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/career"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to all positions
          </Link>

          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center flex-shrink-0">
              <job.icon size={28} className="text-[#6DD8C0]" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                {job.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
                <span className="flex items-center gap-1.5">
                  <Briefcase size={14} /> {job.department}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {job.type}
                </span>
                <span className="flex items-center gap-1.5">
                  <DollarSign size={14} /> {job.salary}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  About This Role
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {job.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Key Responsibilities
                </h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="text-[#1B8F7E] mt-0.5 flex-shrink-0"
                      />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Requirements
                </h2>
                <ul className="space-y-3">
                  {job.requirements.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="text-[#3DC4A8] mt-0.5 flex-shrink-0"
                      />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="sticky top-28 space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4">Job Summary</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="text-gray-500 block mb-1">
                        Department
                      </span>
                      <span className="font-medium text-gray-900">
                        {job.department}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block mb-1">
                        Location
                      </span>
                      <span className="font-medium text-gray-900">
                        {job.location}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block mb-1">
                        Job Type
                      </span>
                      <span className="font-medium text-gray-900">
                        {job.type}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block mb-1">
                        Experience
                      </span>
                      <span className="font-medium text-gray-900">
                        {job.experience}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block mb-1">Salary</span>
                      <span className="font-medium text-gray-900">
                        {job.salary}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/career/${slug}/apply`}
                  className="w-full inline-flex items-center justify-center gap-2 gradient-primary text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-[#1B8F7E]/25 hover:shadow-xl hover:shadow-[#1B8F7E]/40 transition-all duration-300 hover:scale-105"
                >
                  Apply Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
