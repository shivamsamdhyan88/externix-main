"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageSquare, Search, Trash2, Loader2, X, Save, Download, CheckSquare, Square, User, Mail, Phone, Building, ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../layout";

interface Contact { id: string; name: string; email: string; phone: string; company: string; message: string; status: string; notes: string; createdAt: string; updatedAt: string; }

const statusOpts = [
  { value: "new", label: "New", color: "bg-blue-100 text-blue-700" },
  { value: "read", label: "Read", color: "bg-yellow-100 text-yellow-700" },
  { value: "replied", label: "Replied", color: "bg-green-100 text-green-700" },
  { value: "closed", label: "Closed", color: "bg-gray-100 text-gray-700" },
];
function getColor(s: string) { return statusOpts.find((o) => o.value === s)?.color || "bg-gray-100 text-gray-700"; }
function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }

function exportCSV(data: Contact[]) {
  const h = ["Name", "Email", "Phone", "Company", "Message", "Status", "Date"];
  const rows = data.map((c) => [c.name, c.email, c.phone, c.company, c.message.replace(/"/g, '""'), c.status, fmtDate(c.createdAt)]);
  const csv = [h, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `contacts_${new Date().toISOString().split("T")[0]}.csv`; a.click();
}

export default function ContactsPage() {
  const { dark } = useDarkMode();
  const [data, setData] = useState<Contact[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detail, setDetail] = useState<Contact | null>(null);
  const [editNotes, setEditNotes] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(() => {
    setLoading(true);
    const p = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) p.set("search", search);
    if (status) p.set("status", status);
    fetch(`/api/contacts?${p}`).then((r) => r.json()).then((d) => { setData(d.data || []); setTotal(d.total || 0); setLoading(false); }).catch(() => setLoading(false));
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
    if (action === "delete") { if (!confirm(`Delete ${ids.length} messages?`)) return; await fetch("/api/contacts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids }) }); }
    else await fetch("/api/contacts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids, status: action }) });
    setSelected(new Set()); fetchData();
  };

  const handleSave = async () => {
    if (!detail) return; setSaving(true);
    await fetch("/api/contacts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: detail.id, status: editStatus, notes: editNotes }) });
    setSaving(false); fetchData(); setDetail((p) => p ? { ...p, status: editStatus, notes: editNotes } : null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete?")) return;
    await fetch("/api/contacts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (detail?.id === id) setDetail(null); fetchData();
  };

  const openDetail = (c: Contact) => { setDetail(c); setEditNotes(c.notes); setEditStatus(c.status);
    if (c.status === "new") fetch("/api/contacts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: c.id, status: "read" }) }).then(() => fetchData()); };

  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";
  const inputBg = dark ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-white border-gray-200 text-gray-900";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className={`text-2xl font-bold ${textMain}`}>Contact Messages</h1><p className={`text-sm mt-1 ${textSub}`}>{total} total</p></div>
        <button onClick={() => exportCSV(data)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E]"><Download size={16} /> Export CSV</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputBg} focus:border-[#1B8F7E] outline-none text-sm`} /></div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`px-4 py-2.5 rounded-xl border ${inputBg} outline-none text-sm min-w-[160px]`}>
          <option value="">All Statuses</option>{statusOpts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
      </div>

      {selected.size > 0 && (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${dark ? "bg-[#1B8F7E]/20" : "bg-[#e6f5f2]"} border border-[#1B8F7E]/30 flex-wrap`}>
          <span className={`text-sm font-medium ${textMain}`}>{selected.size} selected</span>
          <div className="flex gap-2 ml-auto flex-wrap">
            {statusOpts.map((s) => <button key={s.value} onClick={() => bulkAction(s.value)} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${s.color}`}>{s.label}</button>)}
            <button onClick={() => bulkAction("delete")} className="text-xs px-3 py-1.5 rounded-lg font-medium bg-red-100 text-red-700">Delete</button>
            <button onClick={() => setSelected(new Set())} className={`text-xs px-3 py-1.5 rounded-lg ${textSub}`}>Clear</button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {loading ? <div className="flex justify-center py-12"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>
        : data.length === 0 ? <div className={`${cardBg} rounded-2xl border shadow-sm px-6 py-12 text-center`}><MessageSquare size={40} className="mx-auto mb-3 text-gray-300" /><p className={`font-medium ${textSub}`}>No messages found</p></div>
        : data.map((c) => (
          <div key={c.id} className={`${cardBg} rounded-2xl border shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer`} onClick={() => openDetail(c)}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <button onClick={(e) => { e.stopPropagation(); toggleOne(c.id); }} className="mt-1">
                  {selected.has(c.id) ? <CheckSquare size={16} className="text-[#1B8F7E]" /> : <Square size={16} className="text-gray-400" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`font-semibold ${textMain}`}>{c.name}</h3>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getColor(c.status)}`}>{c.status}</span>
                    {c.status === "new" && <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />}
                  </div>
                  <p className={`text-sm ${textSub} mb-1`}>{c.email}</p>
                  <p className={`text-sm ${textMain} line-clamp-2`}>{c.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-xs ${textSub}`}>{fmtDate(c.createdAt)}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(c.id); }} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className={`text-xs ${textSub}`}>Showing {(page-1)*limit+1}–{Math.min(page*limit,total)} of {total}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => Math.max(1,p-1))} disabled={page===1} className="p-2 rounded-lg disabled:opacity-30"><ChevronLeft size={16} className={textSub} /></button>
            {Array.from({length:Math.min(5,totalPages)},(_,i)=>{const p=page<=3?i+1:page+i-2;if(p<1||p>totalPages)return null;return<button key={p} onClick={()=>setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-medium ${p===page?"bg-[#1B8F7E] text-white":textSub}`}>{p}</button>;})}
            <button onClick={() => setPage((p) => Math.min(totalPages,p+1))} disabled={page===totalPages} className="p-2 rounded-lg disabled:opacity-30"><ChevronRight size={16} className={textSub} /></button>
          </div>
        </div>
      )}

      {detail && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDetail(null)} />
          <div className={`relative w-full max-w-lg ${dark ? "bg-gray-800" : "bg-white"} shadow-2xl overflow-y-auto`}>
            <div className={`sticky top-0 ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} border-b px-6 py-4 flex items-center justify-between z-10`}>
              <h2 className={`text-lg font-bold ${textMain}`}>Message Details</h2>
              <button onClick={() => setDetail(null)} className="p-2 rounded-lg hover:bg-gray-100"><X size={18} className={textSub} /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid gap-3">
                <div className="flex items-center gap-3"><User size={16} className="text-gray-400" /><span className={`text-sm ${textMain}`}>{detail.name}</span></div>
                <div className="flex items-center gap-3"><Mail size={16} className="text-gray-400" /><a href={`mailto:${detail.email}`} className="text-sm text-[#1B8F7E]">{detail.email}</a></div>
                {detail.phone && <div className="flex items-center gap-3"><Phone size={16} className="text-gray-400" /><a href={`tel:${detail.phone}`} className="text-sm text-[#1B8F7E]">{detail.phone}</a></div>}
                {detail.company && <div className="flex items-center gap-3"><Building size={16} className="text-gray-400" /><span className={`text-sm ${textMain}`}>{detail.company}</span></div>}
              </div>
              <div className="space-y-3"><h3 className={`text-sm font-semibold ${textSub} uppercase`}>Message</h3><p className={`text-sm leading-relaxed ${dark?"bg-gray-700":"bg-gray-50"} rounded-xl p-4 ${textMain}`}>{detail.message}</p></div>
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
