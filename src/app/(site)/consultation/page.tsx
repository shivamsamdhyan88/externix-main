"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  Phone,
  Video,
  MessageCircle,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Lightbulb,
  Target,
  Handshake,
  HeadphonesIcon,
} from "lucide-react";

const consultationSteps = [
  {
    icon: HeadphonesIcon,
    title: "Understand Your Needs",
    description: "We listen to your business challenges and requirements",
  },
  {
    icon: Lightbulb,
    title: "Explain Our Services",
    description: "We walk you through how Externix can help your business",
  },
  {
    icon: Target,
    title: "Suggest a Strategy",
    description: "We recommend a tailored approach for your goals",
  },
  {
    icon: Handshake,
    title: "Build Trust",
    description: "No obligations — just a transparent, friendly conversation",
  },
];

const modeOptions = [
  {
    id: "phone",
    icon: Phone,
    label: "Phone Call",
    description: "We'll call you at your preferred time",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp",
    description: "Chat or voice call via WhatsApp",
  },
  {
    id: "google-meet",
    icon: Video,
    label: "Google Meet",
    description: "Face-to-face video consultation",
  },
];

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

export default function ConsultationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedMode, setSelectedMode] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    date: "",
    timeSlot: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, mode: selectedMode }),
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

  // Get tomorrow's date as min date for the date picker
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  if (submitted) {
    return (
      <>
        <section className="gradient-hero pt-32 pb-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Free Consultation
            </h1>
          </div>
        </section>
        <section className="section-padding bg-white">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-[#e6f5f2] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-[#1B8F7E]" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Consultation Booked!
            </h2>
            <p className="text-gray-500 text-lg mb-3 max-w-md mx-auto">
              Thank you, <strong className="text-gray-900">{form.fullName}</strong>!
              Your free consultation has been scheduled.
            </p>
            <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto">
              Our team will reach out to you via{" "}
              <strong className="text-gray-700">
                {modeOptions.find((m) => m.id === selectedMode)?.label || "your preferred mode"}
              </strong>{" "}
              on <strong className="text-gray-700">{form.date}</strong> at{" "}
              <strong className="text-gray-700">{form.timeSlot}</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 gradient-primary text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-[#1B8F7E]/25 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Go to Homepage
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-gray-700 border border-gray-200 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Explore Services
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
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <CalendarCheck size={14} className="text-[#6DD8C0]" />
            <span className="text-[#6DD8C0] text-sm font-medium">
              100% Free &middot; No Obligations
            </span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Book a{" "}
            <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">
              Free Consultation
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Schedule a free 15–30 minute call with our experts. We&apos;ll
            understand your needs, explain our services, and suggest a tailored
            strategy — no strings attached.
          </p>
        </div>
      </section>

      {/* What to Expect */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              What to Expect
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A friendly, no-pressure conversation designed to help your
              business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationSteps.map((step, i) => (
              <div
                key={step.title}
                className="group text-center p-6 rounded-2xl border border-gray-100 card-hover hover:border-[#3DC4A8]/40"
              >
                <div className="w-14 h-14 rounded-xl bg-[#e6f5f2] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1B8F7E] transition-colors duration-300">
                  <step.icon
                    size={24}
                    className="text-[#1B8F7E] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <div className="text-xs font-bold text-[#3DC4A8] mb-2">
                  STEP {i + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Schedule Your Call
            </h2>
            <div className="inline-flex items-center gap-2 text-gray-500">
              <Clock size={16} className="text-[#3DC4A8]" />
              <span>15–30 minutes &middot; Completely free</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Your Details
              </h3>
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
                    placeholder="Your full name"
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
                    placeholder="you@company.com"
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
                    Company / Business Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Preferred Mode */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                How would you like to connect?{" "}
                <span className="text-red-500">*</span>
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Choose your preferred communication mode
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {modeOptions.map((mode) => (
                  <label
                    key={mode.id}
                    className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedMode === mode.id
                        ? "border-[#1B8F7E] bg-[#e6f5f2]"
                        : "border-gray-200 hover:border-[#3DC4A8]/40 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="mode"
                      value={mode.id}
                      required
                      checked={selectedMode === mode.id}
                      onChange={() => setSelectedMode(mode.id)}
                      className="sr-only"
                    />
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        selectedMode === mode.id
                          ? "bg-[#1B8F7E] text-white"
                          : "bg-[#e6f5f2] text-[#1B8F7E]"
                      }`}
                    >
                      <mode.icon size={22} />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-gray-900 text-sm">
                        {mode.label}
                      </div>
                      <div className="text-gray-400 text-xs mt-1">
                        {mode.description}
                      </div>
                    </div>
                    {selectedMode === mode.id && (
                      <div className="absolute top-3 right-3">
                        <CheckCircle2 size={18} className="text-[#1B8F7E]" />
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Date & Time */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Pick a Date & Time
              </h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    min={getMinDate()}
                    value={form.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Preferred Time Slot <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="timeSlot"
                    required
                    value={form.timeSlot}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  >
                    <option value="">Select a time slot</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot} (IST)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Service Interest & Message */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Tell Us More
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Which service are you interested in?
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm"
                  >
                    <option value="">Select a service (optional)</option>
                    <option value="voice-process">Voice Process</option>
                    <option value="non-voice-process">Non-Voice Process</option>
                    <option value="inbound-outbound">
                      Inbound & Outbound
                    </option>
                    <option value="email-process">Email Process</option>
                    <option value="it-helpdesk">IT Help Desk</option>
                    <option value="data-mining">Data Mining</option>
                    <option value="digital-marketing">
                      Digital Marketing
                    </option>
                    <option value="social-media">
                      Social Media Management
                    </option>
                    <option value="multiple">
                      Multiple Services / Not Sure
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Anything specific you&apos;d like to discuss?{" "}
                    <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="E.g. We're a startup looking for customer support solutions, need help with social media marketing, etc."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#1B8F7E] focus:ring-2 focus:ring-[#1B8F7E]/20 outline-none transition-all text-sm resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-400">
                By booking, you agree to our{" "}
                <Link
                  href="/privacy"
                  className="text-[#1B8F7E] hover:underline"
                >
                  Privacy Policy
                </Link>
                . This consultation is completely free.
              </p>
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 gradient-primary text-white px-10 py-4 rounded-xl font-semibold shadow-lg shadow-[#1B8F7E]/25 hover:shadow-xl hover:shadow-[#1B8F7E]/40 transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Booking...
                  </>
                ) : (
                  <>
                    Book My Free Consultation
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
