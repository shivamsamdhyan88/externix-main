"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Upload,
  FileText,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { getJobBySlug } from "@/data/jobs";

export default function ApplyPage() {
  const params = useParams();
  const slug = params.slug as string;
  const job = getJobBySlug(slug);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    currentLocation: "",
    linkedin: "",
    coverLetter: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const removeFile = () => {
    setFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          jobSlug: slug,
          jobTitle: job?.title || "",
          resumeFileName: fileName,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  if (!job) {
    return (
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">
            Job Not Found
          </h1>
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

  if (submitted) {
    return (
      <>
        <section className="gradient-hero pt-32 pb-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href={`/career/${slug}`}
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to job details
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Apply for {job.title}
            </h1>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-[#e6f5f2] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-[#1B8F7E]" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Application Submitted!
            </h2>
            <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
              Thank you for applying for the{" "}
              <strong className="text-gray-900">{job.title}</strong> position.
              Our team will review your application and get back to you soon.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/career"
                className="inline-flex items-center gap-2 gradient-primary text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-[#1B8F7E]/25 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Browse More Jobs
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-700 border border-gray-200 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/career/${slug}`}
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to job details
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Apply for {job.title}
          </h1>
          <p className="text-gray-300">
            {job.department} &middot; {job.location} &middot; {job.type}
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Personal Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Current Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="currentLocation"
                    required
                    value={form.currentLocation}
                    onChange={handleChange}
                    placeholder="City, State"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Professional Details */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Professional Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Total Experience <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="experience"
                    required
                    value={form.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  >
                    <option value="">Select experience</option>
                    <option value="fresher">Fresher</option>
                    <option value="0-1">0–1 Year</option>
                    <option value="1-2">1–2 Years</option>
                    <option value="2-3">2–3 Years</option>
                    <option value="3-5">3–5 Years</option>
                    <option value="5+">5+ Years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Upload Resume <span className="text-red-500">*</span>
              </h2>

              {!fileName ? (
                <label
                  htmlFor="resume"
                  className="group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#3DC4A8] hover:bg-[#e6f5f2]/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#e6f5f2] flex items-center justify-center mb-4 group-hover:bg-[#1B8F7E] transition-colors duration-300">
                    <Upload
                      size={24}
                      className="text-[#1B8F7E] group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Click to upload your resume
                  </p>
                  <p className="text-xs text-gray-400">
                    PDF, DOC, or DOCX (Max 5MB)
                  </p>
                  <input
                    ref={fileInputRef}
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between bg-[#e6f5f2] rounded-xl p-4 border border-[#c5e8df]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                      <FileText size={20} className="text-[#1B8F7E]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {fileName}
                      </p>
                      <p className="text-xs text-gray-500">Ready to upload</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Cover Letter */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Cover Letter{" "}
                <span className="text-sm font-normal text-gray-400">
                  (Optional)
                </span>
              </h2>
              <textarea
                name="coverLetter"
                value={form.coverLetter}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us why you'd be a great fit for this role..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm resize-none"
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-400">
                By submitting, you agree to our{" "}
                <Link
                  href="/privacy"
                  className="text-[#1B8F7E] hover:underline"
                >
                  Privacy Policy
                </Link>
              </p>
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 gradient-primary text-white px-10 py-4 rounded-xl font-semibold shadow-lg shadow-[#1B8F7E]/25 hover:shadow-xl hover:shadow-[#1B8F7E]/40 transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
