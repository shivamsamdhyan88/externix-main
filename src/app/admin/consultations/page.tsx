"use client";

import { useState, useEffect, useCallback } from "react";
import { CalendarCheck, Search, Eye, Trash2, Loader2, X, Save, Download, CheckSquare, Square, User, Mail, Phone, Building, Video, MessageCircle, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../layout";

interface Consultation {
  id: string; fullName: string; email: string; phone: string; company: string; date: string;
  timeSlot: string; mode: string; service: string; message: string; status: string; notes: string;
  createdAt: string; updatedAt: string;
}

const statusOpts = [
  { value: "pending", label: "Pending", color: "bg-yellow-100 text-yellow-700" },
  { value: "confirmed", label: "Confirmed", color: "bg-blue-100 text-blue-700" },
  { value: "completed", label: "Completed", color: "bg-green-100 text-green-700" },
  { value: "cancelled", label: "Cancelled", color: "bg-gray-100 text-gray-700" },
  { value: "no-show", label: "No Show", color: "bg-red-100 text-red-700" },
];
const modeLabels: Record<string, string> = { phone: "Phone", whatsapp: "WhatsApp", "google-meet": "Google Meet" };
const svcLabels: Record<string, string> = { "voice-process": "Voice", "non-voice-process": "Non-Voice", "inbound-outbound": "Inbound/Outbound", "email-process": "Email", "it-helpdesk": "IT Help Desk", "data-mining": "Data Mining", "digital-marketing": "Digital Marketing", "social-media": "Social Media", multiple: "Multiple" };

function getColor(s: string) { return statusOpts.find((o) => o.value === s)?.color || "bg-gray-100 text-gray-700"; }
function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }

function exportCSV(data: Consultation[]) {
  const h = ["Name", "Email", "Phone", "Company", "Date", "Time", "Mode", "Service", "Status", "Booked On"];
  const rows = data.map((c) => [c.fullName, c.email, c.phone, c.company, c.date, c.timeSlot, modeLabels[c.mode] || c.mode, svcLabels[c.service] || c.service, c.status, fmtDate(c.createdAt)]);
  const csv = [h, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `consultations_${new Date().toISOString().split("T")[0]}.csv`; a.click();
}

export default function ConsultationsPage() {
  const { dark } = useDarkMode();
  const [data, setData] = useState<Consultation[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detail, setDetail] = useState<Consultation | null>(null);
  const [editNotes, setEditNotes] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(() => {
    setLoading(true);
    const p = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) p.set("search", search);
    if (status) p.set("status", status);
    fetch(`/api/consultations?${p}`).then((r) => r.json()).then((d) => { setData(d.data || []); setTotal(d.total || 0); setLoading(false); }).catch(() => setLoading(false));
  }, [page, limit, search, status]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => { setPage(1); }, [search, status]);

  const totalPages = Math.ceil(total / limit);
  const allSelected = data.length > 0 && data.every((c) => selected.has(c.id));
  const toggleAll = () => allSelected ? setSelected(new Set()) : setSelected(new Set(data.map((c) => c.id)));
  const toggleOne = (id: string) => { const s = new Set(selected); s.has(id) ? s.delete(id) : s.add(id); setSelected(s); };

  const bulkAction = async (action: string) => {
    const ids = Array.from(selected);
    if (!ids.length) return;
    if (action === "delete") { if (!confirm(`Delete ${ids.length} consultations?`)) return; await fetch("/api/consultations", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids }) }); }
    else await fetch("/api/consultations", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids, status: action }) });
    setSelected(new Set()); fetchData();
  };

  const handleSave = async () => {
    if (!detail) return; setSaving(true);
    await fetch("/api/consultations", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: detail.id, status: editStatus, notes: editNotes }) });
    setSaving(false); fetchData(); setDetail((p) => p ? { ...p, status: editStatus, notes: editNotes } : null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete?")) return;
    await fetch("/api/consultations", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (detail?.id === id) setDetail(null); fetchData();
  };

  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";
  const inputBg = dark ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-white border-gray-200 text-gray-900";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className={`text-2xl font-bold ${textMain}`}>Consultations</h1><p className={`text-sm mt-1 ${textSub}`}>{total} total</p></div>
        <button onClick={() => exportCSV(data)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E]"><Download size={16} /> Export CSV</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputBg} focus:border-[#1B8F7E] outline-none text-sm`} /></div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`px-4 py-2.5 rounded-xl border ${inputBg} outline-none text-sm min-w-[160px]`}>
          <option value="">All Statuses</option>{statusOpts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
      </div>

      {selected.size > 0 && (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${dark ? "bg-[#1B8F7E]/20" : "bg-[#e6f5f2]"} border border-[#1B8F7E]/30`}>
          <span className={`text-sm font-medium ${textMain}`}>{selected.size} selected</span>
          <div className="flex gap-2 ml-auto">
            {statusOpts.map((s) => <button key={s.value} onClick={() => bulkAction(s.value)} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${s.color}`}>{s.label}</button>)}
            <button onClick={() => bulkAction("delete")} className="text-xs px-3 py-1.5 rounded-lg font-medium bg-red-100 text-red-700">Delete</button>
            <button onClick={() => setSelected(new Set())} className={`text-xs px-3 py-1.5 rounded-lg ${textSub}`}>Clear</button>
          </div>
        </div>
      )}

      <div className={`${cardBg} rounded-2xl border shadow-sm overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className={`border-b ${dark ? "border-gray-700 bg-gray-800/50" : "border-gray-100 bg-gray-50/50"}`}>
              <th className="px-4 py-3.5 w-10"><button onClick={toggleAll}>{allSelected ? <CheckSquare size={16} className="text-[#1B8F7E]" /> : <Square size={16} className="text-gray-400" />}</button></th>
              <th className={`text-left px-4 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Client</th>
              <th className={`text-left px-4 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Schedule</th>
              <th className={`text-left px-4 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Mode</th>
              <th className={`text-left px-4 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Status</th>
              <th className={`text-right px-4 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Actions</th>
            </tr></thead>
            <tbody className={`divide-y ${dark ? "divide-gray-700" : "divide-gray-50"}`}>
              {loading ? <tr><td colSpan={6} className="py-12 text-center"><Loader2 size={24} className="animate-spin text-[#1B8F7E] mx-auto" /></td></tr>
              : data.length === 0 ? <tr><td colSpan={6} className="px-6 py-12 text-center"><CalendarCheck size={40} className="mx-auto mb-3 text-gray-300" /><p className={`font-medium ${textSub}`}>No consultations found</p></td></tr>
              : data.map((c) => (
                <tr key={c.id} className={`${dark ? "hover:bg-gray-700/50" : "hover:bg-gray-50/50"}`}>
                  <td className="px-4 py-4"><button onClick={() => toggleOne(c.id)}>{selected.has(c.id) ? <CheckSquare size={16} className="text-[#1B8F7E]" /> : <Square size={16} className="text-gray-400" />}</button></td>
                  <td className="px-4 py-4"><p className={`font-medium ${textMain}`}>{c.fullName}</p><p className="text-xs text-gray-400">{c.company || c.email}</p></td>
                  <td className="px-4 py-4"><p className={textMain}>{c.date}</p><p className="text-xs text-gray-400">{c.timeSlot}</p></td>
                  <td className={`px-4 py-4 ${textSub}`}>{modeLabels[c.mode] || c.mode}</td>
                  <td className="px-4 py-4">
                    <select value={c.status} onChange={(e) => { fetch("/api/consultations", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: c.id, status: e.target.value }) }).then(() => fetchData()); }}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 cursor-pointer ${getColor(c.status)}`}>
                      {statusOpts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setDetail(c); setEditNotes(c.notes); setEditStatus(c.status); }} className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2]"><Eye size={16} /></button>
                      <button onClick={() => handleDelete(c.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className={`flex items-center justify-between px-6 py-4 border-t ${dark ? "border-gray-700" : "border-gray-100"}`}>
            <p className={`text-xs ${textSub}`}>Showing {(page-1)*limit+1}–{Math.min(page*limit,total)} of {total}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1,p-1))} disabled={page===1} className={`p-2 rounded-lg disabled:opacity-30`}><ChevronLeft size={16} className={textSub} /></button>
              {Array.from({length: Math.min(5,totalPages)},(_,i) => { const p = page<=3?i+1:page+i-2; if(p<1||p>totalPages) return null; return <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-medium ${p===page?"bg-[#1B8F7E] text-white":textSub}`}>{p}</button>; })}
              <button onClick={() => setPage((p) => Math.min(totalPages,p+1))} disabled={page===totalPages} className={`p-2 rounded-lg disabled:opacity-30`}><ChevronRight size={16} className={textSub} /></button>
            </div>
          </div>
        )}
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDetail(null)} />
          <div className={`relative w-full max-w-lg ${dark ? "bg-gray-800" : "bg-white"} shadow-2xl overflow-y-auto`}>
            <div className={`sticky top-0 ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border-b px-6 py-4 flex items-center justify-between z-10`}>
              <h2 className={`text-lg font-bold ${textMain}`}>Consultation Details</h2>
              <button onClick={() => setDetail(null)} className="p-2 rounded-lg hover:bg-gray-100"><X size={18} className={textSub} /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-3">
                <h3 className={`text-sm font-semibold ${textSub} uppercase`}>Client</h3>
                <div className="grid gap-3">
                  <div className="flex items-center gap-3"><User size={16} className="text-gray-400" /><span className={`text-sm ${textMain}`}>{detail.fullName}</span></div>
                  <div className="flex items-center gap-3"><Mail size={16} className="text-gray-400" /><a href={`mailto:${detail.email}`} className="text-sm text-[#1B8F7E]">{detail.email}</a></div>
                  <div className="flex items-center gap-3"><Phone size={16} className="text-gray-400" /><a href={`tel:${detail.phone}`} className="text-sm text-[#1B8F7E]">{detail.phone}</a></div>
                  {detail.company && <div className="flex items-center gap-3"><Building size={16} className="text-gray-400" /><span className={`text-sm ${textMain}`}>{detail.company}</span></div>}
                </div>
              </div>
              <div className={`${dark ? "bg-gray-700" : "bg-gray-50"} rounded-xl p-4 space-y-2`}>
                <div className="flex items-center gap-2"><CalendarCheck size={14} className="text-[#1B8F7E]" /><span className={`text-sm ${textMain}`}>{detail.date} at {detail.timeSlot}</span></div>
                <div className="flex items-center gap-2"><Video size={14} className="text-[#1B8F7E]" /><span className={`text-sm ${textMain}`}>{modeLabels[detail.mode]||detail.mode}</span></div>
                {detail.service && <div className="flex items-center gap-2"><MessageCircle size={14} className="text-[#1B8F7E]" /><span className={`text-sm ${textMain}`}>{svcLabels[detail.service]||detail.service}</span></div>}
              </div>
              {detail.message && <div className="space-y-3"><h3 className={`text-sm font-semibold ${textSub} uppercase`}>Message</h3><p className={`text-sm ${dark?"bg-gray-700":"bg-gray-50"} rounded-xl p-4 ${textMain}`}>{detail.message}</p></div>}
              <div className="space-y-3"><h3 className={`text-sm font-semibold ${textSub} uppercase`}>Status</h3>
                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)} className={`w-full px-4 py-2.5 rounded-xl border ${inputBg} text-sm outline-none`}>
                  {statusOpts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
              <div className="space-y-3"><h3 className={`text-sm font-semibold ${textSub} uppercase flex items-center gap-2`}><MessageSquare size={14} /> Notes</h3>
                <textarea value={editNotes} onChange={(e) => setEditNotes(e.target.value)} rows={4} placeholder="Add notes..." className={`w-full px-4 py-3 rounded-xl border ${inputBg} text-sm outline-none resize-none`} /></div>
              <button onClick={handleSave} disabled={saving} className="w-full py-3 rounded-xl bg-gradient-to-r from-[#14665E] to-[#3DC4A8] text-white font-semibold shadow-lg flex items-center justify-center gap-2 disabled:opacity-70">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}{saving ? "Saving..." : "Save Changes"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
