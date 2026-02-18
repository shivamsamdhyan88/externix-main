"use client";

import { useState, useEffect, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, CalendarCheck, MessageSquare,
  Briefcase, LogOut, Menu, X, Shield, ChevronRight,
  History, Moon, Sun, BookOpen, FileCode, Languages,
} from "lucide-react";

// Dark mode context
const DarkModeContext = createContext({ dark: false, toggle: () => {} });
export const useDarkMode = () => useContext(DarkModeContext);

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/consultations", label: "Consultations", icon: CalendarCheck },
  { href: "/admin/contacts", label: "Contact Messages", icon: MessageSquare },
  { href: "/admin/jobs", label: "Job Listings", icon: Briefcase },
  { href: "/admin/blogs", label: "Blog Posts", icon: BookOpen },
  { href: "/admin/pages", label: "Pages", icon: FileCode },
  { href: "/admin/content", label: "Site Content", icon: Languages },
  { href: "/admin/activity", label: "Activity Log", icon: History },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [dark, setDark] = useState(false);
  const [adminName, setAdminName] = useState("Admin");
  const [counts, setCounts] = useState({ apps: 0, consults: 0, contacts: 0 });

  useEffect(() => {
    const saved = localStorage.getItem("admin_dark_mode");
    if (saved === "true") setDark(true);
  }, []);

  useEffect(() => {
    // Fetch new counts for badges
    fetch("/api/admin/dashboard")
      .then((r) => r.json())
      .then((d) => {
        if (d.applications) {
          setCounts({
            apps: d.applications.new || 0,
            consults: d.consultations.pending || 0,
            contacts: d.contacts.new || 0,
          });
        }
        if (d.recentLogs?.[0]?.adminEmail) {
          // Try to extract name from session
        }
      })
      .catch(() => {});

    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((d) => { if (d.name) setAdminName(d.name); })
      .catch(() => {});
  }, [pathname]);

  const toggleDark = () => {
    setDark((prev) => {
      localStorage.setItem("admin_dark_mode", String(!prev));
      return !prev;
    });
  };

  if (pathname === "/admin/login") return <>{children}</>;

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const getBadge = (href: string) => {
    if (href === "/admin/applications" && counts.apps > 0) return counts.apps;
    if (href === "/admin/consultations" && counts.consults > 0) return counts.consults;
    if (href === "/admin/contacts" && counts.contacts > 0) return counts.contacts;
    return 0;
  };

  return (
    <DarkModeContext.Provider value={{ dark, toggle: toggleDark }}>
      <div className={`min-h-screen flex ${dark ? "bg-gray-900" : "bg-gray-50"}`}>
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 ${dark ? "bg-gray-950" : "bg-[#0B2D42]"} text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B8F7E] to-[#3DC4A8] flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <div>
                <span className="font-bold text-sm">Externix</span>
                <span className="text-[#6DD8C0] text-xs ml-1.5 font-medium">Admin</span>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-white/10">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const active = isActive(link.href);
              const badge = getBadge(link.href);
              return (
                <Link key={link.href} href={link.href} onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    active ? "bg-[#1B8F7E] text-white shadow-lg shadow-[#1B8F7E]/30" : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}>
                  <link.icon size={20} className={active ? "text-white" : "text-gray-400 group-hover:text-white"} />
                  <span className="flex-1">{link.label}</span>
                  {badge > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                      {badge}
                    </span>
                  )}
                  {active && !badge && <ChevronRight size={14} className="text-white/60" />}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 border-t border-white/10">
            <button onClick={handleLogout} disabled={loggingOut}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200">
              <LogOut size={20} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col min-h-screen">
          <header className={`h-16 ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30`}>
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              <Menu size={20} className={dark ? "text-gray-300" : "text-gray-600"} />
            </button>

            <div className="flex items-center gap-4 ml-auto">
              {/* Dark Mode Toggle */}
              <button onClick={toggleDark}
                className={`p-2 rounded-xl transition-colors ${dark ? "bg-gray-700 text-yellow-400 hover:bg-gray-600" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                title={dark ? "Light mode" : "Dark mode"}>
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B8F7E] to-[#3DC4A8] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{adminName.charAt(0).toUpperCase()}</span>
                </div>
                <span className={`text-sm font-medium hidden sm:block ${dark ? "text-gray-200" : "text-gray-700"}`}>
                  {adminName}
                </span>
              </div>
            </div>
          </header>

          <main className={`flex-1 p-4 lg:p-8 ${dark ? "text-gray-100" : ""}`}>{children}</main>
        </div>
      </div>
    </DarkModeContext.Provider>
  );
}
