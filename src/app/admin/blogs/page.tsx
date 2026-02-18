"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { BookOpen, Search, Plus, Edit, Trash2, Loader2, Eye, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../layout";

interface Blog { id: string; title: string; slug: string; excerpt: string; author: string; status: string; createdAt: string; }

function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }

export default function BlogsPage() {
  const { dark } = useDarkMode();
  const [data, setData] = useState<Blog[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const fetchData = useCallback(() => {
    setLoading(true);
    const p = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) p.set("search", search);
    fetch(`/api/admin/blogs?${p}`).then((r) => r.json()).then((d) => { setData(d.data || []); setTotal(d.total || 0); setLoading(false); }).catch(() => setLoading(false));
  }, [page, search]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => { setPage(1); }, [search]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;
    await fetch("/api/admin/blogs", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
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
        <div><h1 className={`text-2xl font-bold ${textMain}`}>Blog Posts</h1><p className={`text-sm mt-1 ${textSub}`}>{total} posts</p></div>
        <Link href="/admin/blogs/new" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E]">
          <Plus size={16} /> New Blog Post
        </Link>
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search blogs..." value={search} onChange={(e) => setSearch(e.target.value)}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputBg} focus:border-[#1B8F7E] outline-none text-sm`} />
      </div>

      <div className="grid gap-4">
        {loading ? <div className="flex justify-center py-12"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>
        : data.length === 0 ? (
          <div className={`${cardBg} rounded-2xl border shadow-sm px-6 py-12 text-center`}>
            <BookOpen size={40} className="mx-auto mb-3 text-gray-300" />
            <p className={`font-medium ${textSub}`}>No blog posts yet</p>
            <Link href="/admin/blogs/new" className="inline-flex items-center gap-2 mt-4 text-[#1B8F7E] text-sm font-medium"><Plus size={14} /> Create your first post</Link>
          </div>
        ) : data.map((blog) => (
          <div key={blog.id} className={`${cardBg} rounded-2xl border shadow-sm p-5`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className={`font-semibold ${textMain}`}>{blog.title}</h3>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${blog.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {blog.status}
                  </span>
                </div>
                <p className={`text-xs ${textSub} mb-1`}>/{blog.slug} &middot; by {blog.author} &middot; {fmtDate(blog.createdAt)}</p>
                {blog.excerpt && <p className={`text-sm ${textSub} line-clamp-2`}>{blog.excerpt}</p>}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {blog.status === "published" && (
                  <Link href={`/blog/${blog.slug}`} target="_blank" className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2]"><ExternalLink size={16} /></Link>
                )}
                <Link href={`/admin/blogs/${blog.id}`} className="p-2 rounded-lg text-gray-400 hover:text-[#1B8F7E] hover:bg-[#e6f5f2]"><Edit size={16} /></Link>
                <button onClick={() => handleDelete(blog.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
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
