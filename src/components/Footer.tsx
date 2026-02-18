import Link from "next/link";
import Image from "next/image";
import { Linkedin, Twitter, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "Voice Process", href: "/services#voice" },
    { label: "Non-Voice Process", href: "/services#non-voice" },
    { label: "Inbound & Outbound", href: "/services#inbound-outbound" },
    { label: "Email Process", href: "/services#email" },
    { label: "IT Help Desk", href: "/services#it-helpdesk" },
    { label: "Data Mining", href: "/services#data-mining" },
    { label: "Digital Marketing", href: "/services#digital-marketing" },
    { label: "Social Media Management", href: "/services#social-media-management" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Career", href: "/career" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "POSH Policy", href: "/posh" },
  ],
  Industries: [
    { label: "Healthcare", href: "/services" },
    { label: "Finance", href: "/services" },
    { label: "E-commerce", href: "/services" },
    { label: "Technology", href: "/services" },
    { label: "Retail", href: "/services" },
    { label: "Telecom", href: "/services" },
    { label: "Startups", href: "/services" },
  ],
};

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="gradient-dark text-gray-300">
      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-0">
        <div className="gradient-primary rounded-2xl p-8 md:p-12 text-center relative overflow-hidden transform -translate-y-16 shadow-2xl">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-teal-100 mb-8 max-w-2xl mx-auto text-lg">
              Get started today or book a free 15–30 minute consultation with our
              experts to explore tailored solutions for your business.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-[#14665E] px-8 py-3.5 rounded-lg font-semibold hover:bg-[#e6f5f2] transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Get Started
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-all duration-200"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <Image
                src="/logo-dark.png"
                alt="Externix Informatics"
                width={180}
                height={50}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              Empowering businesses with world-class BPO solutions. We deliver
              excellence in customer service, data management, and process
              optimization.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1B8F7E] hover:border-[#1B8F7E] transition-all duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-[#3DC4A8] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <a href="mailto:support@externix.com" className="flex items-center gap-2 hover:text-[#3DC4A8] transition-colors">
              <Mail size={14} /> support@externix.com
            </a>
            <a href="tel:+919560772014" className="flex items-center gap-2 hover:text-[#3DC4A8] transition-colors">
              <Phone size={14} /> +91 9560772014
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> Gurugram, Haryana, India
            </span>
          </div>
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Externix Informatics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
