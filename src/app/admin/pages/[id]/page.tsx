"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Eye } from "lucide-react";
import RichEditor from "@/components/admin/RichEditor";
import { useDarkMode } from "../../layout";

export default function PageEditorPage() {
  const { dark } = useDarkMode();
  const params = useParams();
  const router = useRouter();
  const isNew = params.id === "new";

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", content: "", metaTitle: "", metaDesc: "", metaKeywords: "", status: "draft",
  });

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/admin/pages?page=1&limit=100`).then((r) => r.json()).then((d) => {
        const pg = (d.data || []).find((p: { id: string }) => p.id === params.id);
        if (pg) setForm({
          title: pg.title, slug: pg.slug, content: pg.content || "",
          metaTitle: pg.metaTitle || "", metaDesc: pg.metaDesc || "",
          metaKeywords: pg.metaKeywords || "", status: pg.status,
        });
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const handleSave = async (publishStatus?: string) => {
    setSaving(true);
    const body = { ...form, status: publishStatus || form.status };

    if (isNew) {
      const res = await fetch("/api/admin/pages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (res.ok) router.push(`/admin/pages/${data.id}`);
    } else {
      await fetch("/api/admin/pages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: params.id, ...body }) });
    }
    setSaving(false);
  };

  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-4 py-2.5 rounded-xl border ${dark ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-white border-gray-200 text-gray-900"} focus:border-[#1B8F7E] outline-none text-sm`;

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin/pages" className={`p-2 rounded-lg ${dark ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}><ArrowLeft size={20} className={textSub} /></Link>
          <h1 className={`text-2xl font-bold ${textMain}`}>{isNew ? "New Page" : "Edit Page"}</h1>
        </div>
        <div className="flex items-center gap-2">
          {form.status === "published" && !isNew && (
            <Link href={`/p/${form.slug}`} target="_blank" className={`p-2 rounded-lg ${dark ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}><Eye size={18} className={textSub} /></Link>
          )}
          <button onClick={() => handleSave("draft")} disabled={saving}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium border ${dark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
            Save Draft
          </button>
          <button onClick={() => handleSave("published")} disabled={saving}
            className="px-4 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E] flex items-center gap-2">
            {saving && <Loader2 size={14} className="animate-spin" />}
            {form.status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {/* Title & Slug */}
      <div className={`${cardBg} rounded-2xl border shadow-sm p-6 space-y-4`}>
        <div>
          <label className={`block text-sm font-medium ${textSub} mb-1.5`}>Page Title *</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })}
            placeholder="Enter page title..." className={inputCls} />
        </div>
        <div>
          <label className={`block text-sm font-medium ${textSub} mb-1.5`}>Slug</label>
          <div className="flex items-center gap-2">
            <span className={`text-sm ${textSub}`}>/p/</span>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" className={inputCls} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`${cardBg} rounded-2xl border shadow-sm p-6`}>
        <label className={`block text-sm font-medium ${textSub} mb-3`}>Page Content</label>
        <RichEditor value={form.content} onChange={(html) => setForm({ ...form, content: html })} dark={dark} placeholder="Write page content..." />
      </div>

      {/* Meta Details */}
      <div className={`${cardBg} rounded-2xl border shadow-sm p-6 space-y-4`}>
        <h2 className={`font-semibold ${textMain}`}>SEO / Meta Details</h2>
        <div>
          <label className={`block text-sm font-medium ${textSub} mb-1.5`}>Meta Title</label>
          <input value={form.metaTitle} onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
            placeholder="SEO title" className={inputCls} />
        </div>
        <div>
          <label className={`block text-sm font-medium ${textSub} mb-1.5`}>Meta Description</label>
          <textarea value={form.metaDesc} onChange={(e) => setForm({ ...form, metaDesc: e.target.value })} rows={2}
            placeholder="SEO description..." className={`${inputCls} resize-none`} />
        </div>
        <div>
          <label className={`block text-sm font-medium ${textSub} mb-1.5`}>Meta Keywords</label>
          <input value={form.metaKeywords} onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
            placeholder="keyword1, keyword2" className={inputCls} />
        </div>
      </div>
    </div>
  );
}
