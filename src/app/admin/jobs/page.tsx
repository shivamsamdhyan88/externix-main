"use client";

import { Briefcase, ExternalLink } from "lucide-react";
import Link from "next/link";
import { jobs } from "@/data/jobs";

export default function JobsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Listings</h1>
          <p className="text-gray-500 text-sm mt-1">
            {jobs.length} active positions
          </p>
        </div>
        <Link
          href="/career"
          target="_blank"
          className="inline-flex items-center gap-2 text-sm text-[#1B8F7E] font-medium hover:underline"
        >
          View Public Careers Page <ExternalLink size={14} />
        </Link>
      </div>

      {/* Info Banner */}
      <div className="bg-[#e6f5f2] border border-[#c5e8df] rounded-2xl p-5">
        <p className="text-sm text-[#14665E]">
          <strong>Note:</strong> Job listings are currently managed in the codebase at{" "}
          <code className="bg-[#d0ece5] px-1.5 py-0.5 rounded text-xs">
            src/data/jobs.ts
          </code>
          . Dynamic job management via the admin panel can be added in a future update.
        </p>
      </div>

      {/* Jobs Grid */}
      <div className="grid gap-4">
        {jobs.map((job) => (
          <div
            key={job.slug}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#e6f5f2] flex items-center justify-center flex-shrink-0">
                  <job.icon size={22} className="text-[#1B8F7E]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {job.department}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {job.location}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {job.type}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {job.experience}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {job.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-green-100 text-green-700">
                  Active
                </span>
                <Link
                  href={`/career/${job.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2] transition-colors"
                  title="View on website"
                >
                  <ExternalLink size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
