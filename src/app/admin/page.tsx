"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText, CalendarCheck, MessageSquare, TrendingUp, TrendingDown,
  ArrowRight, Loader2, Clock, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend,
} from "recharts";
import { useDarkMode } from "./layout";

const CHART_COLORS = ["#1B8F7E", "#3DC4A8", "#6DD8C0", "#0B2D42", "#14665E", "#F59E0B"];
const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700", reviewing: "bg-yellow-100 text-yellow-700",
  shortlisted: "bg-purple-100 text-purple-700", interview: "bg-indigo-100 text-indigo-700",
  rejected: "bg-red-100 text-red-700", hired: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700", confirmed: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700", cancelled: "bg-gray-100 text-gray-700",
  read: "bg-blue-100 text-blue-700", replied: "bg-green-100 text-green-700",
};

function formatTime(dateStr: string) {
  const d = new Date(dateStr);
  const diff = Date.now() - d.getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function Trend({ current, previous }: { current: number; previous: number }) {
  if (previous === 0 && current === 0) return <span className="text-xs text-gray-400">No change</span>;
  const pct = previous === 0 ? 100 : Math.round(((current - previous) / previous) * 100);
  const up = pct >= 0;
  return (
    <span className={`flex items-center gap-0.5 text-xs font-medium ${up ? "text-green-600" : "text-red-500"}`}>
      {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
      {Math.abs(pct)}% vs last week
    </span>
  );
}

export default function AdminDashboard() {
  const { dark } = useDarkMode();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((r) => r.json())
      .then((d) => { setStats(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>;
  if (!stats) return <div className="text-center py-12 text-gray-500">Failed to load dashboard.</div>;

  const cards = [
    { title: "Applications", value: stats.applications.total, today: stats.applications.today, thisWeek: stats.applications.thisWeek, lastWeek: stats.applications.lastWeek, sub: `${stats.applications.new} new`, icon: FileText, color: "from-[#1B8F7E] to-[#3DC4A8]", href: "/admin/applications" },
    { title: "Consultations", value: stats.consultations.total, today: stats.consultations.today, thisWeek: stats.consultations.thisWeek, lastWeek: stats.consultations.lastWeek, sub: `${stats.consultations.pending} pending`, icon: CalendarCheck, color: "from-[#0B2D42] to-[#14665E]", href: "/admin/consultations" },
    { title: "Contacts", value: stats.contacts.total, today: stats.contacts.today, thisWeek: stats.contacts.thisWeek, lastWeek: stats.contacts.lastWeek, sub: `${stats.contacts.new} unread`, icon: MessageSquare, color: "from-[#14665E] to-[#1B8F7E]", href: "/admin/contacts" },
    { title: "This Week", value: stats.applications.thisWeek + stats.consultations.thisWeek + stats.contacts.thisWeek, today: stats.applications.today + stats.consultations.today + stats.contacts.today, thisWeek: stats.applications.thisWeek + stats.consultations.thisWeek + stats.contacts.thisWeek, lastWeek: stats.applications.lastWeek + stats.consultations.lastWeek + stats.contacts.lastWeek, sub: "Total activity", icon: TrendingUp, color: "from-[#3DC4A8] to-[#6DD8C0]", href: "#" },
  ];

  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="space-y-8">
      <div>
        <h1 className={`text-2xl font-bold ${textMain}`}>Dashboard</h1>
        <p className={`text-sm mt-1 ${textSub}`}>Welcome back! Here&apos;s your overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link key={c.title} href={c.href}
            className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${c.color} text-white shadow-xl hover:scale-[1.02] transition-transform`}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-6 translate-x-6" />
            <c.icon size={24} className="text-white/80 mb-3" />
            <div className="text-3xl font-bold mb-1">{c.value}</div>
            <div className="text-sm font-medium text-white/80">{c.title}</div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-white/60">{c.sub}</span>
              <Trend current={c.thisWeek} previous={c.lastWeek} />
            </div>
            {c.today > 0 && (
              <div className="absolute top-3 right-3 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                +{c.today} today
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Area Chart - Daily Trend */}
        <div className={`lg:col-span-2 ${cardBg} rounded-2xl border shadow-sm p-6`}>
          <h2 className={`font-semibold ${textMain} mb-4`}>7-Day Activity Trend</h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={stats.charts.dailyData}>
              <defs>
                <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B8F7E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1B8F7E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorConsults" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3DC4A8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3DC4A8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorContacts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0B2D42" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0B2D42" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#374151" : "#f0f0f0"} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: dark ? "#9CA3AF" : "#6B7280" }} />
              <YAxis tick={{ fontSize: 12, fill: dark ? "#9CA3AF" : "#6B7280" }} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: dark ? "#1F2937" : "#fff", border: "none", borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="applications" stroke="#1B8F7E" fill="url(#colorApps)" strokeWidth={2} name="Applications" />
              <Area type="monotone" dataKey="consultations" stroke="#3DC4A8" fill="url(#colorConsults)" strokeWidth={2} name="Consultations" />
              <Area type="monotone" dataKey="contacts" stroke="#0B2D42" fill="url(#colorContacts)" strokeWidth={2} name="Contacts" />
              <Legend />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Application Status */}
        <div className={`${cardBg} rounded-2xl border shadow-sm p-6`}>
          <h2 className={`font-semibold ${textMain} mb-4`}>Application Status</h2>
          {stats.charts.appStatusData.length === 0 ? (
            <div className="flex items-center justify-center h-[280px] text-gray-400 text-sm">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={stats.charts.appStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {stats.charts.appStatusData.map((_: unknown, i: number) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Service Distribution Bar Chart */}
      {stats.charts.serviceData.length > 0 && (
        <div className={`${cardBg} rounded-2xl border shadow-sm p-6`}>
          <h2 className={`font-semibold ${textMain} mb-4`}>Consultations by Service</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.charts.serviceData}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#374151" : "#f0f0f0"} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: dark ? "#9CA3AF" : "#6B7280" }} />
              <YAxis tick={{ fontSize: 12, fill: dark ? "#9CA3AF" : "#6B7280" }} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: dark ? "#1F2937" : "#fff", border: "none", borderRadius: 12 }} />
              <Bar dataKey="value" fill="#1B8F7E" radius={[6, 6, 0, 0]} name="Bookings" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Activity + Tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className={`${cardBg} rounded-2xl border shadow-sm`}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-[#1B8F7E]" />
              <h2 className={`font-semibold ${textMain}`}>Recent Applications</h2>
            </div>
            <Link href="/admin/applications" className="text-[#1B8F7E] text-sm font-medium hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {(stats.recentApplications || []).length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-400 text-sm">No applications yet</div>
            ) : (
              stats.recentApplications.map((a: any) => (
                <div key={a.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-gray-50/50">
                  <div><p className={`text-sm font-medium ${textMain}`}>{a.fullName}</p><p className="text-xs text-gray-400">{a.jobTitle}</p></div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[a.status] || "bg-gray-100 text-gray-700"}`}>{a.status}</span>
                    <span className="text-xs text-gray-400">{formatTime(a.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className={`${cardBg} rounded-2xl border shadow-sm`}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-[#1B8F7E]" />
              <h2 className={`font-semibold ${textMain}`}>Recent Activity</h2>
            </div>
            <Link href="/admin/activity" className="text-[#1B8F7E] text-sm font-medium hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {(stats.recentLogs || []).length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-400 text-sm">No activity yet</div>
            ) : (
              stats.recentLogs.map((log: any) => (
                <div key={log.id} className="px-6 py-3.5 hover:bg-gray-50/50">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm ${textMain}`}>
                      <span className="font-medium">{log.adminEmail}</span>
                      <span className={`${textSub} ml-1`}>{log.action}</span>
                      <span className="text-[#1B8F7E] ml-1">{log.entity}</span>
                    </p>
                    <span className="text-xs text-gray-400">{formatTime(log.createdAt)}</span>
                  </div>
                  {log.details && <p className="text-xs text-gray-400 mt-0.5">{log.details}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
