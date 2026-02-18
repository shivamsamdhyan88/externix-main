"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FileCode, Search, Plus, Edit, Trash2, Loader2, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../layout";

interface Page { id: string; title: string; slug: string; status: string; metaTitle: string; createdAt: string; updatedAt: string; }

function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }

export default function PagesListPage() {
  const { dark } = useDarkMode();
  const [data, setData] = useState<Page[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const fetchData = useCallback(() => {
    setLoading(true);
    const p = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) p.set("search", search);
    fetch(`/api/admin/pages?${p}`).then((r) => r.json()).then((d) => { setData(d.data || []); setTotal(d.total || 0); setLoading(false); }).catch(() => setLoading(false));
  }, [page, search]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => { setPage(1); }, [search]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    await fetch("/api/admin/pages", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetchData();
  };

  const totalPages = Math.ceil(total / limit);
  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";
  const inputBg = dark ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-white border-gray-200";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className={`text-2xl font-bold ${textMain}`}>Pages</h1><p className={`text-sm mt-1 ${textSub}`}>{total} pages</p></div>
        <Link href="/admin/pages/new" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E]">
          <Plus size={16} /> New Page
        </Link>
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search pages..." value={search} onChange={(e) => setSearch(e.target.value)}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputBg} focus:border-[#1B8F7E] outline-none text-sm`} />
      </div>

      <div className={`${cardBg} rounded-2xl border shadow-sm overflow-hidden`}>
        <table className="w-full text-sm">
          <thead><tr className={`border-b ${dark ? "border-gray-700 bg-gray-800/50" : "border-gray-100 bg-gray-50/50"}`}>
            <th className={`text-left px-6 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Page Title</th>
            <th className={`text-left px-6 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Slug</th>
            <th className={`text-left px-6 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Status</th>
            <th className={`text-left px-6 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Updated</th>
            <th className={`text-right px-6 py-3.5 text-xs font-semibold ${textSub} uppercase`}>Actions</th>
          </tr></thead>
          <tbody className={`divide-y ${dark ? "divide-gray-700" : "divide-gray-50"}`}>
            {loading ? <tr><td colSpan={5} className="py-12 text-center"><Loader2 size={24} className="animate-spin text-[#1B8F7E] mx-auto" /></td></tr>
            : data.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center">
                <FileCode size={40} className="mx-auto mb-3 text-gray-300" />
                <p className={`font-medium ${textSub}`}>No pages yet</p>
                <Link href="/admin/pages/new" className="inline-flex items-center gap-2 mt-4 text-[#1B8F7E] text-sm font-medium"><Plus size={14} /> Create your first page</Link>
              </td></tr>
            ) : data.map((pg) => (
              <tr key={pg.id} className={`${dark ? "hover:bg-gray-700/50" : "hover:bg-gray-50/50"}`}>
                <td className={`px-6 py-4 font-medium ${textMain}`}>{pg.title}</td>
                <td className={`px-6 py-4 ${textSub}`}>/p/{pg.slug}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${pg.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{pg.status}</span>
                </td>
                <td className={`px-6 py-4 text-xs ${textSub}`}>{fmtDate(pg.updatedAt)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {pg.status === "published" && <Link href={`/p/${pg.slug}`} target="_blank" className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2]"><ExternalLink size={16} /></Link>}
                    <Link href={`/admin/pages/${pg.id}`} className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2]"><Edit size={16} /></Link>
                    <button onClick={() => handleDelete(pg.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className={`text-xs ${textSub}`}>Page {page} of {totalPages}</p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1,p-1))} disabled={page===1} className="p-2 rounded-lg disabled:opacity-30"><ChevronLeft size={16} /></button>
            <button onClick={() => setPage((p) => Math.min(totalPages,p+1))} disabled={page===totalPages} className="p-2 rounded-lg disabled:opacity-30"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
